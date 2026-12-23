const mongoose = require('mongoose');

const jobApplicationSchema = new mongoose.Schema({
  company: { type: String, required: true, trim: true, maxlength: 100 },
  role: { type: String, required: true, trim: true, maxlength: 100 },
  dateApplied: { type: Date, default: Date.now },
  status: {
    type: String,
    enum: ['applied', 'interview', 'rejected', 'offer'],
    default: 'applied'
  },
  jobLink: {
    type: String,
    trim: true,
    maxlength: 2048,
    default: '',
    validate: {
      validator: (value) => {
        if (!value) return true;
        try {
          const url = new URL(value);
          return ['http:', 'https:'].includes(url.protocol);
        } catch {
          return false;
        }
      },
      message: 'Job link must be a valid http or https URL'
    }
  },
  notes: { type: String, trim: true, maxlength: 2000, default: '' }
}, { timestamps: true });

module.exports = mongoose.model('JobApplication', jobApplicationSchema);