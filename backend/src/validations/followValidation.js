const { param } = require('express-validator');

exports.userIdValidation = [
  param('userId')
    .isMongoId()
    .withMessage('Invalid user ID'),
];