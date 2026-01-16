const ChatRoomSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  },

  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor"
  }

}, { timestamps: true });

module.exports = mongoose.model("ChatRoom", ChatRoomSchema);
