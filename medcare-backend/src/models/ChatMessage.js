const ChatMessageSchema = new mongoose.Schema({
  roomId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "ChatRoom",
    required: true
  },

  senderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  message: String
}, { timestamps: true });

module.exports = mongoose.model("ChatMessage", ChatMessageSchema);
