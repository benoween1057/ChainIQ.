const mongoose = require('mongoose');
const { Schema } = mongoose;
const TransactionSchema = new Schema({
  transactionUuid: { type: String, required: true, unique: true },
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  asset: String,
  amount: Schema.Types.Decimal128,
  type: { type: String, enum: ['credit','debit','deposit','withdrawal'] },
  reference: String
}, { timestamps: true });
TransactionSchema.index({ userId: 1, createdAt: -1 });
module.exports = mongoose.model('Transaction', TransactionSchema);
