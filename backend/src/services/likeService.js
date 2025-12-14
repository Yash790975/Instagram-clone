const Like = require('../models/Like');
const Post = require('../models/Post');

exports.likePost = async (userId, postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const existingLike = await Like.findOne({ userId, postId });
  if (existingLike) {
    throw new Error('You already liked this post');
  }

  await Like.create({ userId, postId });

  return {
    message: 'Post liked successfully',
  };
};

exports.unlikePost = async (userId, postId) => {
  const like = await Like.findOneAndDelete({ userId, postId });

  if (!like) {
    throw new Error('You have not liked this post');
  }

  return {
    message: 'Post unliked successfully',
  };
};

exports.getPostLikes = async (postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const likes = await Like.find({ postId })
    .populate('userId', 'username email')
    .sort({ createdAt: -1 });

  return {
    count: likes.length,
    likes: likes.map(like => ({
      id: like._id,
      user: {
        id: like.userId._id,
        username: like.userId.username,
        email: like.userId.email,
      },
      likedAt: like.createdAt,
    })),
  };
};