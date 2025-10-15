const mongoose = require('mongoose');
const SubmissionSchema = new mongoose.Schema({
  assignment: { type: mongoose.Schema.Types.ObjectId, ref: 'Assignment', required: true },
  student: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  answer: { type: String, required: true },
  submittedAt: { type: Date, default: Date.now },
  reviewed: { type: Boolean, default: false }
});
SubmissionSchema.index({ assignment: 1, student: 1 }, { unique: true });
module.exports = mongoose.model('Submission', SubmissionSchema);
