const mongoose = require('mongoose');

const processedPaymentSchema = new mongoose.Schema({
  paymentId: {
    type: String,
    required: true,
    unique: true // unique already creates the index (a second `index: true` only triggers a duplicate-index warning)
  },
  email: {
    type: String,
    required: true,
    lowercase: true,
    trim: true,
    index: true
  },
  plan: {
    type: String,
    default: 'Core PRO'
  },
  amount: {
    type: Number,
    default: 0
  },
  source: {
    type: String,
    enum: ['webhook', 'verify_session', 'sandbox'],
    default: 'webhook'
  },
  // Stripe event type for non-checkout webhook rows (refund, failed invoice, cancelled subscription)
  eventType: {
    type: String,
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ProcessedPayment', processedPaymentSchema);
