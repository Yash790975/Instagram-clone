const commentService = require('../services/commentService');

// Add comment
exports.addComment = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { postId } = req.params;
    const { text } = req.body;
    const result = await commentService.addComment(userId, postId, text);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Get post comments
exports.getPostComments = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const result = await commentService.getPostComments(postId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

// Delete comment
exports.deleteComment = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { commentId } = req.params;
    const result = await commentService.deleteComment(commentId, userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};