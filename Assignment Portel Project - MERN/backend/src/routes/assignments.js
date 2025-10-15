const router = require('express').Router();
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const controller = require('../controllers/assignmentController');

router.post('/', auth, roles(['teacher']), controller.createAssignment);
router.get('/', auth, controller.getAssignments);
router.put('/:id', auth, roles(['teacher']), controller.updateAssignment);
router.post('/:id/publish', auth, roles(['teacher']), controller.publishAssignment);
router.post('/:id/complete', auth, roles(['teacher']), controller.completeAssignment);
router.delete('/:id', auth, roles(['teacher']), controller.deleteAssignment);
router.get('/:id/submissions', auth, roles(['teacher']), controller.getSubmissions);

module.exports = router;
