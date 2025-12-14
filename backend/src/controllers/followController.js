const followService = require('../services/followService');

exports.followUser = async (req, res, next) => {
  try {
    const followerId = req.user.userId;
    const { userId } = req.params;
    const result = await followService.followUser(followerId, userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.unfollowUser = async (req, res, next) => {
  try {
    const followerId = req.user.userId;
    const { userId } = req.params;
    const result = await followService.unfollowUser(followerId, userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getFollowers = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const result = await followService.getFollowers(userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getFollowing = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const result = await followService.getFollowing(userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};