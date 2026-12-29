const mongoose = require('mongoose')

const skillSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, required: true, trim: true, maxlength: 500 },
  category: { type: String, required: true, trim: true, maxlength: 40 },
  type: { type: String, required: true, enum: ['offer', 'learn'] },
  level: { type: String, default: 'Any level', enum: ['Beginner', 'Intermediate', 'Advanced', 'Any level'] },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true }
}, { timestamps: true })

skillSchema.index({ type: 1, category: 1, createdAt: -1 })

module.exports = mongoose.model('Skill', skillSchema)
