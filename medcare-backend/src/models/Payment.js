const PaymentSchema = new mongoose.Schema({
  orderId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Order"
  },

  paymentMethod: String,
  transactionId: String,
  amount: Number,

  status: {
    type: String,
    enum: ["SUCCESS", "FAILED", "PENDING"]
  }

}, { timestamps: true });

module.exports = mongoose.model("Payment", PaymentSchema);
