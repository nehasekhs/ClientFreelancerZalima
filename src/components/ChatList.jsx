import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const ChatList = ({ currentUser, onSelectChat, onStartNewChat }) => {
  const [chats, setChats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChats();
  }, []);

  const loadChats = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL || "http://localhost:5000"}/api/chat/user-chats `, {
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        }
      });

      if (response.ok) {
        const data = await response.json();
        setChats(data.chats || []);
      }
    } catch (error) {
      console.error('Error loading chats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = (now - date) / (1000 * 60 * 60);

    if (diffInHours < 24) {
      return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    } else if (diffInHours < 48) {
      return 'Yesterday';
    } else {
      return date.toLocaleDateString();
    }
  };

  const getOtherUser = (chat) => {
    if (chat.client._id === currentUser._id) {
      return chat.freelancer;
    }
    return chat.client;
  };

  const getLastMessagePreview = (chat) => {
    if (!chat.lastMessage) return 'No messages yet';
    const preview = chat.lastMessage.content;
    return preview.length > 50 ? preview.substring(0, 50) + '...' : preview;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-pink-500"></div>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">Your Chats</h2>
        <button
          onClick={onStartNewChat}
          className="px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white rounded-lg transition-colors text-sm"
        >
          Start Chat
        </button>
      </div>
      
      {chats.length === 0 ? (
        <div className="text-center text-gray-400 py-8">
          <p>No chats yet. Start a conversation!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {chats.map((chat) => {
            const otherUser = getOtherUser(chat);
            return (
              <motion.div
                key={chat._id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectChat(chat)}
                className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg cursor-pointer hover:bg-gray-600 transition-colors"
              >
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">
                    {otherUser?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-semibold truncate">
                      {otherUser?.name || 'Unknown User'}
                    </h3>
                    <span className="text-gray-400 text-sm">
                      {formatTime(chat.lastMessage?.timestamp)}
                    </span>
                  </div>
                  
                  <p className="text-gray-400 text-sm truncate">
                    {getLastMessagePreview(chat)}
                  </p>
                  
                  {chat.project && (
                    <p className="text-pink-400 text-xs truncate">
                      Project: {chat.project.title}
                    </p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default ChatList;