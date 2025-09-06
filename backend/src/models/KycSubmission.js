const mongoose = require('mongoose');
const { Schema } = mongoose;
const KycSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  status: { type: String, enum: ['pending','approved','rejected'], default: 'pending' },
  reason: String,
  documents: [String],
  decidedBy: { type: Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });
module.exports = mongoose.model('KycSubmission', KycSchema);
