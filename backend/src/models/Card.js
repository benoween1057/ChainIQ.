const mongoose = require('mongoose');
const { Schema } = mongoose;
const CardSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  cardNumberMask: String,
  cardType: String,
  status: { type: String, enum: ['active','suspended','cancelled'], default: 'active' }
}, { timestamps: true });
module.exports = mongoose.model('Card', CardSchema);
