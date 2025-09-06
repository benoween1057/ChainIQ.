const mongoose = require('mongoose');
const { Schema } = mongoose;
const IdempotencyKeySchema = new Schema({
  key: { type: String, required: true, unique: true },
  status: { type: String, enum: ['processing','completed','failed'], default: 'processing' },
  response: Schema.Types.Mixed
}, { timestamps: true });
module.exports = mongoose.model('IdempotencyKey', IdempotencyKeySchema);
