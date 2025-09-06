const mongoose = require('mongoose');
const { Schema } = mongoose;
const AuditLogSchema = new Schema({
  adminId: { type: Schema.Types.ObjectId, ref: 'User' },
  action: String,
  targetType: String,
  targetId: String,
  meta: Schema.Types.Mixed,
  ip: String,
  userAgent: String,
  requestId: String
}, { timestamps: true });
module.exports = mongoose.model('AuditLog', AuditLogSchema);
