const MedicineCompositionSchema = new mongoose.Schema({
  medicineId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },

  ingredient: { type: String, required: true },
  strength: { type: String, required: true }

});

module.exports = mongoose.model(
  "MedicineComposition",
  MedicineCompositionSchema
);
