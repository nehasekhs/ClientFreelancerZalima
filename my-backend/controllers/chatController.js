const Chat = require('../models/Chat');
const Message = require('../models/Message');
const User = require('../models/User');
const Project = require('../models/Project');

// Generate unique chat ID
const generateChatId = (clientId, freelancerId) => {
  const sortedIds = [clientId, freelancerId].sort();
  return `chat_${sortedIds[0]}_${sortedIds[1]}`;
};

// Create new chat between client and freelancer
const createChat = async (req, res) => {
  try {
    const { freelancerId, projectId } = req.body;
    const clientId = req.userId;

    // Validate freelancer exists
    const freelancer = await User.findById(freelancerId);
    if (!freelancer) {
      return res.status(404).json({ message: "Freelancer not found" });
    }

    // Validate project exists (if provided)
    let project = null;
    if (projectId) {
      project = await Project.findById(projectId);
      if (!project) {
        return res.status(404).json({ message: "Project not found" });
      }
    }

    // Generate chat ID
    const chatId = generateChatId(clientId, freelancerId);

    // Check if chat already exists
    let chat = await Chat.findOne({ chatId });
    
    if (chat) {
      // Chat exists, return it
      await chat.populate('client', 'name email avatarUrl');
      await chat.populate('freelancer', 'name email avatarUrl');
      return res.json({
        message: "Chat already exists",
        chat,
        isNew: false
      });
    }

    // Create new chat
    chat = new Chat({
      chatId,
      client: clientId,
      freelancer: freelancerId,
      project: projectId,
      participants: [
        { user: clientId },
        { user: freelancerId }
      ]
    });

    await chat.save();
    
    // Populate user details
    await chat.populate('client', 'name email avatarUrl');
    await chat.populate('freelancer', 'name email avatarUrl');
    if (project) {
      await chat.populate('project', 'title description');
    }

    res.status(201).json({
      message: "Chat created successfully",
      chat,
      isNew: true
    });

  } catch (err) {
    console.error("❌ Create chat error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get messages for a specific chat
const getChatMessages = async (req, res) => {
  try {
    const { chatId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Verify user has access to this chat
    const chat = await Chat.findOne({ chatId });
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    // Check if user is participant
    const isParticipant = chat.client.toString() === req.userId.toString() || 
                         chat.freelancer.toString() === req.userId.toString();
    
    if (!isParticipant) {
      return res.status(403).json({ message: "Unauthorized access to chat" });
    }

    // Get messages
    const messages = await Message.find({ chatId })
      .populate('sender', 'name email avatarUrl')
      .populate('receiver', 'name email avatarUrl')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    // Get total count
    const total = await Message.countDocuments({ chatId });

    res.json({
      messages: messages.reverse(), // Reverse to show oldest first
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      },
      chat
    });

  } catch (err) {
    console.error("❌ Get chat messages error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get all chats for a user
const getUserChats = async (req, res) => {
  try {
    const userId = req.userId;
    const { page = 1, limit = 20 } = req.query;

    // Get chats where user is either client or freelancer
    const chats = await Chat.find({
      $or: [
        { client: userId },
        { freelancer: userId }
      ],
      isActive: true
    })
    .populate('client', 'name email avatarUrl')
    .populate('freelancer', 'name email avatarUrl')
    .populate('project', 'title description')
    .sort({ 'lastMessage.timestamp': -1, updatedAt: -1 })
    .limit(limit * 1)
    .skip((page - 1) * limit);

    // Get total count
    const total = await Chat.countDocuments({
      $or: [
        { client: userId },
        { freelancer: userId }
      ],
      isActive: true
    });

    res.json({
      chats,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (err) {
    console.error("❌ Get user chats error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Send message (for Socket.IO integration)
const sendMessage = async (io, socket, data) => {
  try {
    const { chatId, content, messageType = 'text' } = data;
    const senderId = socket.userId;

    // Verify chat exists and user is participant
    const chat = await Chat.findOne({ chatId });
    if (!chat) {
      socket.emit('error', { message: 'Chat not found' });
      return;
    }

    const isParticipant = chat.client.toString() === senderId.toString() || 
                         chat.freelancer.toString() === senderId.toString();
    
    if (!isParticipant) {
      socket.emit('error', { message: 'Unauthorized access to chat' });
      return;
    }

    // Determine receiver
    const receiverId = chat.client.toString() === senderId.toString() 
      ? chat.freelancer 
      : chat.client;

    // Create message
    const message = new Message({
      chatId,
      sender: senderId,
      receiver: receiverId,
      project: chat.project,
      content,
      messageType
    });

    await message.save();

    // Populate sender details
    await message.populate('sender', 'name email avatarUrl');

    // Update chat's last message
    chat.lastMessage = {
      content,
      sender: senderId,
      timestamp: new Date()
    };
    await chat.save();

    // Emit message to all users in the chat room
    io.to(chatId).emit('newMessage', message);

    // Emit notification to receiver if not in room
    const receiverSocket = await findUserSocket(io, receiverId.toString());
    if (receiverSocket && !receiverSocket.rooms.has(chatId)) {
      receiverSocket.emit('messageNotification', {
        chatId,
        sender: message.sender,
        content: content.substring(0, 100) + (content.length > 100 ? '...' : ''),
        timestamp: message.createdAt
      });
    }

  } catch (err) {
    console.error("❌ Send message error:", err);
    socket.emit('error', { message: 'Failed to send message' });
  }
};

// Helper function to find user socket
const findUserSocket = async (io, userId) => {
  const sockets = await io.fetchSockets();
  return sockets.find(socket => socket.userId === userId);
};

// Mark messages as read
const markAsRead = async (req, res) => {
  try {
    const { chatId } = req.params;
    const userId = req.userId;

    // Verify chat exists and user is participant
    const chat = await Chat.findOne({ chatId });
    if (!chat) {
      return res.status(404).json({ message: "Chat not found" });
    }

    const isParticipant = chat.client.toString() === userId.toString() || 
                         chat.freelancer.toString() === userId.toString();
    
    if (!isParticipant) {
      return res.status(403).json({ message: "Unauthorized access to chat" });
    }

    // Mark messages as read
    await Message.updateMany(
      { 
        chatId, 
        receiver: userId, 
        isRead: false 
      },
      { 
        isRead: true, 
        readAt: new Date() 
      }
    );

    // Update participant's last seen
    const participant = chat.participants.find(p => p.user.toString() === userId.toString());
    if (participant) {
      participant.lastSeen = new Date();
      await chat.save();
    }

    res.json({ message: "Messages marked as read" });

  } catch (err) {
    console.error("❌ Mark as read error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  createChat,
  getChatMessages,
  getUserChats,
  sendMessage,
  markAsRead,
  generateChatId
};
