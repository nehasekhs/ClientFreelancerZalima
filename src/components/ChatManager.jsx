import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Chat from './Chat';
import ChatList from './ChatList';
import StartChatModal from './StartChatModal';
import chatService from '../utils/chatService';

const ChatManager = ({ currentUser }) => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [showChatList, setShowChatList] = useState(true);
  const [showStartChatModal, setShowStartChatModal] = useState(false);

  useEffect(() => {
    // Initialize chat service connection
    if (currentUser?._id) {
      chatService.connect(currentUser._id);
    }

    return () => {
      chatService.disconnect();
    };
  }, [currentUser]);

  const handleSelectChat = (chat) => {
    setSelectedChat(chat);
    setShowChatList(false);
  };

  const handleCloseChat = () => {
    setSelectedChat(null);
    setShowChatList(true);
  };

  const handleBackToList = () => {
    setShowChatList(true);
    setSelectedChat(null);
  };

  const handleChatCreated = (chat) => {
    setSelectedChat(chat);
    setShowChatList(false);
  };

  return (
    <div className="max-w-4xl mx-auto p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gray-900 rounded-xl p-6"
      >
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-white">Messages</h1>
          {selectedChat && (
            <button
              onClick={handleBackToList}
              className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition-colors"
            >
              Back to Chats
            </button>
          )}
        </div>

        <AnimatePresence mode="wait">
          {showChatList && !selectedChat ? (
            <motion.div
              key="chat-list"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <ChatList 
                currentUser={currentUser} 
                onSelectChat={handleSelectChat}
                onStartNewChat={() => setShowStartChatModal(true)}
              />
            </motion.div>
          ) : selectedChat ? (
            <motion.div
              key="chat"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
            >
              <Chat
                chatId={selectedChat.chatId}
                currentUser={currentUser}
                otherUser={selectedChat.client._id === currentUser._id ? selectedChat.freelancer : selectedChat.client}
                onClose={handleCloseChat}
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <StartChatModal
          isOpen={showStartChatModal}
          onClose={() => setShowStartChatModal(false)}
          currentUser={currentUser}
          onChatCreated={handleChatCreated}
        />
      </motion.div>
    </div>
  );
};

export default ChatManager;