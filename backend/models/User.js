const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    trim: true,
    default: ''
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    default: null
  },
  googleId: {
    type: String,
    default: undefined
  },
  appleId: {
    type: String,
    default: undefined
  },
  authProviders: {
    type: [String],
    default: []
  },
  avatar: {
    type: String,
    default: ''
  },
  isVerified: {
    type: Boolean,
    default: false
  },
  verificationCode: {
    type: String,
    default: null
  },
  verificationCodeHash: {
    type: String,
    default: null
  },
  verificationCodeExpires: {
    type: Date,
    default: null
  },
  resetPasswordCode: {
    type: String,
    default: null
  },
  resetPasswordCodeHash: {
    type: String,
    default: null
  },
  resetPasswordExpires: {
    type: Date,
    default: null
  },
  city: {
    type: String,
    default: ''
  },
  country: {
    type: String,
    default: ''
  },
  isp: {
    type: String,
    default: ''
  },
  // Settings → Profile: 'auto' follows the browser, otherwise an explicit locale code.
  language: {
    type: String,
    enum: ['auto', 'en', 'ur', 'ar'],
    default: 'auto'
  },
  // Settings → Email preferences
  emailPreferences: {
    securityAlerts: { type: Boolean, default: true },
    linkMilestones: { type: Boolean, default: true },
    productUpdates: { type: Boolean, default: false }
  },
  // Settings → Email address change (code is sent to the new address)
  pendingEmail: { type: String, default: null, lowercase: true, trim: true },
  pendingEmailCodeHash: { type: String, default: null },
  pendingEmailExpires: { type: Date, default: null },
  pendingEmailAttempts: { type: Number, default: 0 },
  passwordChangedAt: { type: Date, default: null },
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
  isPro: {
    type: Boolean,
    default: false
  },
  plan: {
    type: String,
    default: 'Free'
  },
  subscriptionDate: {
    type: Date,
    default: null
  },
  // Paid access ends at this time (one-time Stripe payments buy 1 month or 1 year). null = no expiry.
  planExpiresAt: {
    type: Date,
    default: null
  },
  stripeCustomerId: {
    type: String,
    default: null
  },
  tokenVersion: {
    type: Number,
    default: 0
  },
  twoFactorEnabled: {
    type: Boolean,
    default: false
  },
  twoFactorSecretEncrypted: {
    type: String,
    default: null
  },
  twoFactorPendingSecretEncrypted: {
    type: String,
    default: null
  },
  twoFactorLastUsedStep: {
    type: Number,
    default: 0
  },
  twoFactorEnabledAt: {
    type: Date,
    default: null
  },
  twoFactorRecoveryCodes: {
    type: [String],
    default: []
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ googleId: 1 }, { unique: true, sparse: true });
userSchema.index({ appleId: 1 }, { unique: true, sparse: true });
userSchema.index({ role: 1 });

module.exports = mongoose.model('User', userSchema);
