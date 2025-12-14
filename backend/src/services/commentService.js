const Comment = require('../models/Comment');
const Post = require('../models/Post');

exports.addComment = async (userId, postId, text) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const comment = await Comment.create({
    userId,
    postId,
    text,
  });

  await comment.populate('userId', 'username email');

  return {
    message: 'Comment added successfully',
    comment: {
      id: comment._id,
      text: comment.text,
      user: {
        id: comment.userId._id,
        username: comment.userId.username,
      },
      createdAt: comment.createdAt,
    },
  };
};

exports.getPostComments = async (postId) => {
  const post = await Post.findById(postId);
  if (!post) {
    throw new Error('Post not found');
  }

  const comments = await Comment.find({ postId })
    .populate('userId', 'username email')
    .sort({ createdAt: -1 });

  return {
    count: comments.length,
    comments: comments.map(comment => ({
      id: comment._id,
      text: comment.text,
      user: {
        id: comment.userId._id,
        username: comment.userId.username,
        email: comment.userId.email,
      },
      createdAt: comment.createdAt,
    })),
  };
};

exports.deleteComment = async (commentId, userId) => {
  const comment = await Comment.findById(commentId);

  if (!comment) {
    throw new Error('Comment not found');
  }

  if (comment.userId.toString() !== userId.toString()) {
    throw new Error('You can only delete your own comments');
  }

  await Comment.findByIdAndDelete(commentId);

  return {
    message: 'Comment deleted successfully',
  };
};