const Follow = require('../models/Follow');
const User = require('../models/User');

exports.followUser = async (followerId, followingId) => {
  if (followerId.toString() === followingId) {
    throw new Error('You cannot follow yourself');
  }

  const userToFollow = await User.findById(followingId);
  if (!userToFollow) {
    throw new Error('User not found');
  }

  const existingFollow = await Follow.findOne({ followerId, followingId });
  if (existingFollow) {
    throw new Error('You are already following this user');
  }

  await Follow.create({ followerId, followingId });

  return {
    message: 'Successfully followed user',
  };
};

exports.unfollowUser = async (followerId, followingId) => {
  const follow = await Follow.findOneAndDelete({ followerId, followingId });

  if (!follow) {
    throw new Error('You are not following this user');
  }

  return {
    message: 'Successfully unfollowed user',
  };
};

exports.getFollowers = async (userId) => {
  const followers = await Follow.find({ followingId: userId })
    .populate('followerId', 'username email')
    .sort({ createdAt: -1 });

  return {
    count: followers.length,
    followers: followers.map(f => ({
      id: f.followerId._id,
      username: f.followerId.username,
      email: f.followerId.email,
      followedAt: f.createdAt,
    })),
  };
};

exports.getFollowing = async (userId) => {
  const following = await Follow.find({ followerId: userId })
    .populate('followingId', 'username email')
    .sort({ createdAt: -1 });

  return {
    count: following.length,
    following: following.map(f => ({
      id: f.followingId._id,
      username: f.followingId.username,
      email: f.followingId.email,
      followedAt: f.createdAt,
    })),
  };
};