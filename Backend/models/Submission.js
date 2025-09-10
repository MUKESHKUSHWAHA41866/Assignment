// models/Submission.js
const mongoose = require('mongoose');

const submissionSchema = new mongoose.Schema({
  patient: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  patientId: String,
  email: String,
  note: String,
  originalImageUrl: String,     // local path or S3 url
  annotatedImageUrl: String,    // local path or S3 url
  annotationJson: Object,
  reportUrl: String,            // pdf url
  status: { type: String, enum: ['uploaded','annotated','reported'], default: 'uploaded' }
}, { timestamps: true });

module.exports = mongoose.model('Submission', submissionSchema);
