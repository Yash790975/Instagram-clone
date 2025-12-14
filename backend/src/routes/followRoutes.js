
const express = require('express');
const router = express.Router();
const followController = require('../controllers/followController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validateRequest');
const { userIdValidation } = require('../validations/followValidation');

router.post('/:userId', protect, userIdValidation, validate, followController.followUser);
router.delete('/:userId', protect, userIdValidation, validate, followController.unfollowUser);
router.get('/followers/:userId', protect, userIdValidation, validate, followController.getFollowers);
router.get('/following/:userId', protect, userIdValidation, validate, followController.getFollowing);

module.exports = router;