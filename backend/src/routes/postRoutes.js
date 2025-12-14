const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const { protect } = require('../middlewares/authMiddleware');
const { validate } = require('../middlewares/validateRequest');
const { createPostValidation, postIdValidation } = require('../validations/postValidation');

router.post('/', protect, createPostValidation, validate, postController.createPost);
router.get('/feed', protect, postController.getFeed);
router.get('/user/:userId', protect, postController.getUserPosts);
router.get('/:postId', protect, postIdValidation, validate, postController.getPost);
router.delete('/:postId', protect, postIdValidation, validate, postController.deletePost);

module.exports = router; 






























// const express = require('express');
// const router = express.Router();
// const postController = require('../controllers/postController');
// const { protect } = require('../middlewares/authMiddleware');
// const { validate } = require('../middlewares/validateRequest');
// const { createPostValidation, postIdValidation } = require('../validations/postValidation');

// router.post('/', protect, createPostValidation, validate, postController.createPost);
// router.get('/feed', protect, postController.getFeed);
// router.get('/:postId', protect, postIdValidation, validate, postController.getPost);
// router.delete('/:postId', protect, postIdValidation, validate, postController.deletePost);

// module.exports = router;