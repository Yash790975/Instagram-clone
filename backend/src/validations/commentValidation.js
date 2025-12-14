const { body, param } = require('express-validator');

exports.createCommentValidation = [
  param('postId')
    .isMongoId()
    .withMessage('Invalid post ID'),
  
  body('text')
    .trim()
    .notEmpty()
    .withMessage('Comment text is required')
    .isLength({ max: 500 })
    .withMessage('Comment cannot exceed 500 characters'),
];

exports.commentIdValidation = [
  param('commentId')
    .isMongoId()
    .withMessage('Invalid comment ID'),
];