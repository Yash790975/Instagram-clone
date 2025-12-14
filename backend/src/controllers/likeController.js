const likeService = require('../services/likeService');

exports.likePost = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { postId } = req.params;
    const result = await likeService.likePost(userId, postId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.unlikePost = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const { postId } = req.params;
    const result = await likeService.unlikePost(userId, postId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPostLikes = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const result = await likeService.getPostLikes(postId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};