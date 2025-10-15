const Assignment = require('../models/Assignment');
const Submission = require('../models/Submission');

// Create Assignment (Teacher)
exports.createAssignment = async (req,res) => {
  const { title, description, dueDate } = req.body;
  const assignment = new Assignment({
    title, description, dueDate, teacher: req.user.id
  });
  await assignment.save();
  res.json(assignment);
};

// Get Assignments
exports.getAssignments = async (req,res) => {
  const { status, page=1, limit=10 } = req.query;
  let filter = {};
  if(req.user.role === 'teacher') {
    filter.teacher = req.user.id;
    if(status) filter.status = status;
  } else {
    filter.status = 'Published';
  }
  const assignments = await Assignment.find(filter)
    .skip((page-1)*limit).limit(parseInt(limit))
    .sort({ createdAt: -1 });
  res.json(assignments);
};

// Update Assignment
exports.updateAssignment = async (req,res) => {
  const assignment = await Assignment.findById(req.params.id);
  if(!assignment) return res.status(404).json({ message: 'Not found' });
  if(assignment.teacher.toString() !== req.user.id) return res.status(403).send();
  if(assignment.status !== 'Draft') return res.status(400).json({ message:'Only Draft can be updated' });

  const { title, description, dueDate } = req.body;
  if(title) assignment.title = title;
  if(description) assignment.description = description;
  if(dueDate) assignment.dueDate = dueDate;
  await assignment.save();
  res.json(assignment);
};

// Publish Assignment
exports.publishAssignment = async (req,res) => {
  const assignment = await Assignment.findById(req.params.id);
  if(!assignment) return res.status(404).json({ message: 'Not found' });
  if(assignment.teacher.toString() !== req.user.id) return res.status(403).send();
  if(assignment.status !== 'Draft') return res.status(400).json({ message: 'Only Draft can be published' });

  assignment.status = 'Published';
  await assignment.save();
  res.json(assignment);
};

// Complete Assignment
exports.completeAssignment = async (req,res) => {
  const assignment = await Assignment.findById(req.params.id);
  if(!assignment) return res.status(404).json({ message: 'Not found' });
  if(assignment.teacher.toString() !== req.user.id) return res.status(403).send();
  if(assignment.status !== 'Published') return res.status(400).json({ message:'Only Published can be completed' });

  assignment.status = 'Completed';
  await assignment.save();
  res.json(assignment);
};

// Delete Assignment
exports.deleteAssignment = async (req, res) => {
  const assignment = await Assignment.findById(req.params.id);
  if (!assignment) return res.status(404).json({ message: 'Not found' });
  if (assignment.teacher.toString() !== req.user.id) return res.status(403).send();
  if (assignment.status !== 'Draft') return res.status(400).json({ message: 'Only Draft can be deleted' });

  await Assignment.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted' });
};


// Get Submissions
exports.getSubmissions = async (req,res) => {
  const assignment = await Assignment.findById(req.params.id);
  if(!assignment) return res.status(404).json({ message:'Not found' });
  if(assignment.teacher.toString() !== req.user.id) return res.status(403).send();

  const submissions = await Submission.find({ assignment: assignment._id })
    .populate('student','name email')
    .sort({ createdAt: -1 });
  res.json(submissions);
};
