'use strict';

const mongoose = require('mongoose');

/**
 * One row per signed-in device/browser. The session id (sid) is embedded in the JWT,
 * so revoking a row signs that device out on its very next request.
 */
const SessionSchema = new mongoose.Schema({
  sid: { type: String, required: true, unique: true },
  userEmail: { type: String, required: true, lowercase: true, trim: true, index: true },
  method: { type: String, default: 'password' },
  ipHash: { type: String, default: '' },
  browser: { type: String, default: '' },
  os: { type: String, default: '' },
  deviceType: { type: String, default: 'desktop' },
  city: { type: String, default: '' },
  region: { type: String, default: '' },
  country: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now },
  lastSeenAt: { type: Date, default: Date.now },
  revokedAt: { type: Date, default: null },
  revokedReason: { type: String, default: '' }
});

SessionSchema.index({ userEmail: 1, revokedAt: 1, lastSeenAt: -1 });
// Keep ended sessions for 90 days of history, then let MongoDB prune them.
SessionSchema.index({ revokedAt: 1 }, { expireAfterSeconds: 90 * 24 * 60 * 60, partialFilterExpression: { revokedAt: { $type: 'date' } } });

module.exports = mongoose.models.Session || mongoose.model('Session', SessionSchema);
