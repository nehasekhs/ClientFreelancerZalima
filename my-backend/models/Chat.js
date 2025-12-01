const mongoose = require("mongoose");

const chatSchema = new mongoose.Schema(
  {
    chatId: { 
      type: String, 
      required: true, 
      unique: true,
      index: true 
    },
    client: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true,
      index: true 
    },
    freelancer: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "User", 
      required: true,
      index: true 
    },
    project: { 
      type: mongoose.Schema.Types.ObjectId, 
      ref: "Project",
      index: true 
    },
    lastMessage: {
      content: String,
      sender: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      timestamp: { type: Date, default: Date.now }
    },
    isActive: { type: Boolean, default: true },
    participants: [{
      user: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
      joinedAt: { type: Date, default: Date.now },
      lastSeen: { type: Date, default: Date.now }
    }],
    settings: {
      notifications: { type: Boolean, default: true },
      autoArchive: { type: Boolean, default: false }
    }
  },
  { timestamps: true }
);

// Compound index for efficient querying
chatSchema.index({ client: 1, freelancer: 1 });
chatSchema.index({ chatId: 1 });
chatSchema.index({ lastMessage: 1, timestamp: -1 });

module.exports = mongoose.model("Chat", chatSchema);