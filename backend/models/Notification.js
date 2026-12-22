'use strict';

const mongoose = require('mongoose');

const notificationSchema = new mongoose.Schema(
  {
    userId: {
      // Optional: most senders only know the owner's email. It used to be required, which made
      // MongoDB reject click, scan, bio-visit, payment and domain notifications.
      type: String,
      default: null,
      index: true
    },
    ownerEmail: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true
    },
    workspaceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Workspace',
      default: null,
      index: true
    },
    type: {
      type: String,
      required: true,
      enum: [
        'link.expiring_soon',
        'link.expired',
        'link.max_clicks_reached',
        'link.first_click',
        'link.milestone_clicks',
        'domain.verified',
        'domain.failed',
        'payment.succeeded',
        'payment.failed',
        'plan.limit_warning',
        'plan.limit_reached',
        'system.announcement',
        // Types the routes already send. They were missing here, so MongoDB rejected every one
        // of these notifications (link created, milestones, payments, domains) without a trace.
        'system',
        'link_milestone',
        'payment_success',
        'domain_verified',
        'domain_failed',
        // Visitor activity
        'link.click',
        'qr.scan',
        'bio.view'
      ]
    },
    title: {
      type: String,
      required: true,
      trim: true
    },
    body: {
      type: String,
      required: true,
      trim: true
    },
    link: {
      type: String,
      default: null
    },
    refId: {
      type: String,
      default: null,
      index: true
    },
    readAt: {
      type: Date,
      default: null,
      index: true
    },
    createdAt: {
      type: Date,
      default: Date.now,
      index: true
    }
  },
  {
    versionKey: false
  }
);

// Compound indexes for user query performance and de-duplication
notificationSchema.index({ ownerEmail: 1, readAt: 1, createdAt: -1 });
notificationSchema.index({ userId: 1, readAt: 1, createdAt: -1 });
notificationSchema.index({ ownerEmail: 1, type: 1, refId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Notification', notificationSchema);
