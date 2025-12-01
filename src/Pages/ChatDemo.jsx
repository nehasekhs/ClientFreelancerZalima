import React, { useState } from 'react';
import { motion } from 'framer-motion';
import ChatManager from '../components/ChatManager';

const ChatDemo = () => {
  const [currentUser, setCurrentUser] = useState({
    _id: '507f1f77bcf86cd799439011',
    name: 'John Doe',
    email: 'john@example.com',
    avatarUrl: null
  });

  const [userType, setUserType] = useState('client');

  const switchUser = () => {
    if (userType === 'client') {
      setCurrentUser({
        _id: '507f1f77bcf86cd799439012',
        name: 'Jane Smith',
        email: 'jane@example.com',
        avatarUrl: null
      });
      setUserType('freelancer');
    } else {
      setCurrentUser({
        _id: '507f1f77bcf86cd799439011',
        name: 'John Doe',
        email: 'john@example.com',
        avatarUrl: null
      });
      setUserType('client');
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            Real-time Chat System Demo
          </h1>
          <p className="text-gray-400 mb-6">
            Built with Node.js + Express + Socket.IO + React + MongoDB
          </p>
          
          {/* User Switcher */}
          <div className="flex items-center justify-center space-x-4 mb-6">
            <span className="text-gray-300">Current User:</span>
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-pink-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold text-sm">
                  {currentUser.name.charAt(0)}
                </span>
              </div>
              <span className="text-white font-medium">{currentUser.name}</span>
              <span className="text-gray-400">({userType})</span>
            </div>
            <button
              onClick={switchUser}
              className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors text-sm"
            >
              Switch User
            </button>
          </div>
        </motion.div>

        {/* Chat Manager */}
        <ChatManager currentUser={currentUser} />

        {/* Instructions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-8 bg-gray-800 rounded-xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-4">How to Test</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-pink-400 mb-2">Backend Routes</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">POST /api/chat/create-chat</code> - Create new chat</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">GET /api/chat/chats/:chatId</code> - Get messages</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">GET /api/chat/user-chats</code> - Get user chats</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">PUT /api/chat/chats/:chatId/read</code> - Mark as read</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-pink-400 mb-2">Socket.IO Events</h3>
              <ul className="text-gray-300 space-y-1 text-sm">
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">join-chat</code> - Join chat room</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">send-message</code> - Send message</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">typing</code> - Typing indicator</li>
                <li>• <code className="bg-gray-700 px-2 py-1 rounded">mark-read</code> - Mark messages read</li>
              </ul>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-gray-700 rounded-lg">
            <h3 className="text-lg font-semibold text-pink-400 mb-2">Testing Steps</h3>
            <ol className="text-gray-300 space-y-2 text-sm">
              <li>1. Switch between users to simulate different clients/freelancers</li>
              <li>2. Click "Start Chat" to create a new conversation</li>
              <li>3. Use the other user to join the same chat</li>
              <li>4. Send messages and see real-time updates</li>
              <li>5. Test typing indicators and read receipts</li>
            </ol>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default ChatDemo;