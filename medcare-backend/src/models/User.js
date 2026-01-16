const mongoose = require("mongoose");

const AddressSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: String, required: true },

  addressLine1: { type: String, required: true },
  addressLine2: String,

  city: { type: String, required: true },
  state: { type: String, required: true },
  pincode: { type: String, required: true },

  isDefault: { type: Boolean, default: false }
});

const UserSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true },

  password: String, // hashed later

  isEmailVerified: { type: Boolean, default: false },

  addresses: [AddressSchema],

  role: {
    type: String,
    enum: ["USER", "DOCTOR", "ADMIN"],
    default: "USER"
  }

}, { timestamps: true });

module.exports = mongoose.model("User", UserSchema);
