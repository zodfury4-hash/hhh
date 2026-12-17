const mongoose = require('mongoose');

const bioPageSchema = new mongoose.Schema({
  workspaceId: {
    type: mongoose.Schema.Types.Mixed,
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
  slug: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  title: {
    type: String,
    default: 'My Bio Page'
  },
  tagline: {
    type: String,
    default: 'Welcome to my official links'
  },
  avatar: {
    type: String,
    default: ''
  },
  cover: {
    type: String,
    default: ''
  },
  theme: {
    type: String,
    default: 'cyber-dark'
  },
  links: [
    {
      label: String,
      url: String,
      icon: String
    }
  ],
  views: {
    type: Number,
    default: 0
  },
  engagements: {
    type: Number,
    default: 0
  },
  unpublished: {
    type: Boolean,
    default: false
  },

  // ---- Page editor (Build / Design, draft → publish) ----
  // Published content lives in title/tagline/avatar/blocks/design; edits go to `draft` and
  // only become public on "Publish changes". Pages created before the editor have no
  // status/blocks and are treated as published, with their `links` shown as link blocks.
  status: {
    type: String,
    enum: ['draft', 'published'],
    default: 'published'
  },
  goal: {
    type: String,
    default: ''
  },
  blocks: {
    type: [mongoose.Schema.Types.Mixed],
    default: undefined
  },
  design: {
    type: mongoose.Schema.Types.Mixed,
    default: undefined
  },
  draft: {
    type: mongoose.Schema.Types.Mixed,
    default: undefined
  },
  hasUnpublishedChanges: {
    type: Boolean,
    default: false
  },
  // Clicks per block id (link, social icon, image), filled by /m/:slug/b/:blockId
  blockClicks: {
    type: Map,
    of: Number,
    default: undefined
  },
  publishedAt: {
    type: Date,
    default: null
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

bioPageSchema.index({ ownerEmail: 1, slug: 1 });
bioPageSchema.index({ ownerEmail: 1, createdAt: -1 });

module.exports = mongoose.models.BioPage || mongoose.model('BioPage', bioPageSchema);
