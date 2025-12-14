
const express = require('express');
const router = express.Router();
const likeController = require('../controllers/likeController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validateRequest');
const { postIdValidation } = require('../validations/postValidation');

router.post('/:postId', protect, postIdValidation, validate, likeController.likePost);
router.delete('/:postId', protect, postIdValidation, validate, likeController.unlikePost);
router.get('/:postId', protect, postIdValidation, validate, likeController.getPostLikes);

module.exports = router;