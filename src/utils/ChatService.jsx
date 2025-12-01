// src/utils/chatService.js
import { io } from "socket.io-client";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

// Create singleton socket instance
const socket = io(API_URL, {
  transports: ["websocket"],
  autoConnect: true,
});

// Event Listeners Registry
const listeners = {
  newMessage: [],
  typing: [],
  stopTyping: [],
  messagesRead: [],
  error: []
};

// Join a chat room
const joinChat = (chatId) => {
  if (!chatId) return;
  socket.emit("join chat", chatId);
};

// Leave a chat room
const leaveChat = (chatId) => {
  if (!chatId) return;
  socket.emit("leave chat", chatId);
};

// Send message to server
const sendMessage = (chatId, content) => {
  socket.emit("new message", {
    chatId,
    content
  });
};

// Typing events
const startTyping = (chatId) => {
  socket.emit("typing", { chatId });
};

const stopTyping = (chatId) => {
  socket.emit("stop typing", { chatId });
};

// Listen for all important events
socket.on("message received", (message) => invokeListeners("newMessage", message));
socket.on("typing", (data) => invokeListeners("typing", data));
socket.on("stop typing", (data) => invokeListeners("stopTyping", data));
socket.on("messages read", (data) => invokeListeners("messagesRead", data));
socket.on("error", (err) => invokeListeners("error", err));

// Manage listeners (subscribe & cleanup)
const onNewMessage = (callback) => addListener("newMessage", callback);
const onTyping = (callback) => addListener("typing", callback);
const onStopTyping = (callback) => addListener("stopTyping", callback);
const onMessagesRead = (callback) => addListener("messagesRead", callback);
const onError = (callback) => addListener("error", callback);

function addListener(event, callback) {
  listeners[event].push(callback);
}

function invokeListeners(event, data) {
  listeners[event].forEach((cb) => cb(data));
}

// Remove a specific listener
const removeListener = (event, callback) => {
  listeners[event] = listeners[event].filter((cb) => cb !== callback);
};

// Connection Status
const getConnectionStatus = () => socket.connected;

// Export all functionality like a hero squad
export default {
  joinChat,
  leaveChat,
  sendMessage,
  startTyping,
  stopTyping,
  onNewMessage,
  onTyping,
  onStopTyping,
  onMessagesRead,
  onError,
  removeListener,
  getConnectionStatus
};

