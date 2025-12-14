const { body, param } = require('express-validator');

exports.createPostValidation = [
  body('imageUrl')
    .trim()
    .notEmpty()
    .withMessage('Image URL is required')
    .isURL()
    .withMessage('Please provide a valid URL'),
  
  body('caption')
    .optional()
    .trim()
    .isLength({ max: 2200 })
    .withMessage('Caption cannot exceed 2200 characters'),
];

exports.postIdValidation = [
  param('postId')
    .isMongoId()
    .withMessage('Invalid post ID'),
];