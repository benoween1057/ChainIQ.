const mongoose = require('mongoose');
const { Schema } = mongoose;
const DepositAddressSchema = new Schema({
  asset: { type: String, required: true },
  address: { type: String, required: true, unique: true },
  assignedTo: { type: Schema.Types.ObjectId, ref: 'User' },
  assignedAt: Date
}, { timestamps: true });
module.exports = mongoose.model('DepositAddress', DepositAddressSchema);
