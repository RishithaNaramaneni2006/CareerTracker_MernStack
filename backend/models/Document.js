const mongoose = require('mongoose');

const schema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  type: { type: String, required: true },
  name: String,
  mime: String,
  data: Buffer,
});
schema.index({ user: 1, type: 1 }, { unique: true });

module.exports = mongoose.model('Document', schema);
