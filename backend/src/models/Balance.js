const mongoose = require('mongoose');
const { Schema } = mongoose;
const BalanceSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  asset: { type: String, required: true },
  balance: { type: Schema.Types.Decimal128, default: 0 }
}, { timestamps: true });
BalanceSchema.index({ userId: 1, asset: 1 }, { unique: true });
module.exports = mongoose.model('Balance', BalanceSchema);
