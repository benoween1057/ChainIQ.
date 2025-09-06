const mongoose = require('mongoose');
const { Schema } = mongoose;
const userSchema = new Schema({
  email: { type: String, required: true, unique: true, index: true },
  passwordHash: { type: String, required: true },
  name: String,
  roles: { type: [String], default: ['user'] },
  verifiedStatus: { type: String, enum: ['unverified','pending','verified'], default: 'unverified' },
  metadata: { type: Schema.Types.Mixed }
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);
