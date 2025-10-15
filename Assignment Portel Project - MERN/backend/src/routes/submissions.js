const router = require('express').Router();
const auth = require('../middleware/auth');
const roles = require('../middleware/roles');
const controller = require('../controllers/submissionController');

router.post('/assignments/:id/submit', auth, roles(['student']), controller.submitAnswer);
router.get('/assignments/:id/my-submission', auth, roles(['student']), controller.getMySubmission);
router.patch('/submissions/:id/review', auth, roles(['teacher']), controller.reviewSubmission);

module.exports = router;
