const express = require('express');
const router = express.Router();
const commentController = require('../controllers/commentController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validateRequest');
const { createCommentValidation, commentIdValidation } = require('../validations/commentValidation');
const { postIdValidation } = require('../validations/postValidation');

// Add comment
router.post('/:postId', protect, createCommentValidation, validate, commentController.addComment);

// Get post comments
router.get('/:postId', protect, postIdValidation, validate, commentController.getPostComments);

// Delete comment
router.delete('/:commentId', protect, commentIdValidation, validate, commentController.deleteComment);

module.exports = router; 