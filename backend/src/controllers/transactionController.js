const mongoose = require('mongoose');
const Transaction = require('../models/Transaction');
const Balance = require('../models/Balance');
const IdempotencyKey = require('../models/IdempotencyKey');
async function createTransaction(req, res) {
  const { transactionUuid, userId, asset, amount, type, reference } = req.body;
  const idemKey = req.headers['idempotency-key'];
  if (!idemKey) return res.status(400).json({ error: 'Missing Idempotency-Key' });
  let keyDoc = await IdempotencyKey.findOne({ key: idemKey });
  if (keyDoc && keyDoc.status === 'completed') return res.json(keyDoc.response);
  if (!keyDoc) keyDoc = await IdempotencyKey.create({ key: idemKey, status: 'processing' });
  const session = await mongoose.startSession();
  session.startTransaction();
  try {
    let balance = await Balance.findOne({ userId, asset }).session(session);
    if (!balance) balance = await Balance.create([{ userId, asset, balance: 0 }], { session });
    if (type === 'debit' && balance.balance < amount) throw new Error('Insufficient funds');
    balance.balance = type === 'debit' ? balance.balance - amount : balance.balance + amount;
    await balance.save({ session });
    const tx = await Transaction.create([{ transactionUuid, userId, asset, amount, type, reference }], { session });
    await session.commitTransaction();
    const resp = { transaction_id: tx[0]._id, transactionUuid };
    keyDoc.status = 'completed'; keyDoc.response = resp; await keyDoc.save();
    res.status(201).json(resp);
  } catch (e) {
    await session.abortTransaction();
    keyDoc.status = 'failed'; keyDoc.response = { error: e.message }; await keyDoc.save();
    res.status(500).json({ error: e.message });
  } finally { session.endSession(); }
}
module.exports = { createTransaction };
