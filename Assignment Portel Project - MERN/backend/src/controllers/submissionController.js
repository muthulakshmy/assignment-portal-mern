const Submission = require('../models/Submission');
const Assignment = require('../models/Assignment');

// Student submits answer
exports.submitAnswer = async (req,res) => {
  const assignment = await Assignment.findById(req.params.id);
  if(!assignment) return res.status(404).json({ message:'Not found' });
  if(assignment.status !== 'Published') return res.status(400).json({ message:'Not accepting submissions' });
  if(new Date() > assignment.dueDate) return res.status(400).json({ message:'Past due date' });

  const existing = await Submission.findOne({ assignment: assignment._id, student: req.user.id });
  if(existing) return res.status(400).json({ message:'Already submitted' });

  const submission = new Submission({
    assignment: assignment._id,
    student: req.user.id,
    answer: req.body.answer
  });
  await submission.save();
  res.json(submission);
};

// Get student's submission
exports.getMySubmission = async (req,res) => {
  const submission = await Submission.findOne({ assignment: req.params.id, student: req.user.id });
  if(!submission) return res.status(404).json({ message:'Not found' });
  res.json(submission);
};

// Teacher review submission
exports.reviewSubmission = async (req,res) => {
  const submission = await Submission.findById(req.params.id).populate('assignment');
  if(!submission) return res.status(404).json({ message:'Not found' });
  if(submission.assignment.teacher.toString() !== req.user.id) return res.status(403).send();

  submission.reviewed = true;
  await submission.save();
  res.json(submission);
};
