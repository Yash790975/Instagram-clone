const Post = require('../models/Post');
const Follow = require('../models/Follow');
const Like = require('../models/Like');
const Comment = require('../models/Comment');

exports.createPost = async (userId, postData) => {
  const { imageUrl, caption } = postData;

  const post = await Post.create({
    userId,
    imageUrl,
    caption,
  });

  await post.populate('userId', 'username email');

  return {
    message: 'Post created successfully',
    post: {
      id: post._id,
      imageUrl: post.imageUrl,
      caption: post.caption,
      user: {
        id: post.userId._id,
        username: post.userId.username,
      },
      createdAt: post.createdAt,
    },
  };
};

exports.getFeed = async (userId, page = 1, limit = 10) => {
  const following = await Follow.find({ followerId: userId }).select('followingId');
  const followingIds = following.map(f => f.followingId);

  const skip = (page - 1) * limit;
  const posts = await Post.find({ userId: { $in: followingIds } })
    .populate('userId', 'username email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const postsWithDetails = await Promise.all(
    posts.map(async (post) => {
      const likesCount = await Like.countDocuments({ postId: post._id });
      const commentsCount = await Comment.countDocuments({ postId: post._id });
      const isLiked = await Like.exists({ postId: post._id, userId });

      return {
        id: post._id,
        imageUrl: post.imageUrl,
        caption: post.caption,
        user: {
          id: post.userId._id,
          username: post.userId.username,
        },
        likesCount,
        commentsCount,
        isLiked: !!isLiked,
        createdAt: post.createdAt,
      };
    })
  );

  const totalPosts = await Post.countDocuments({ userId: { $in: followingIds } });

  return {
    posts: postsWithDetails,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit),
      totalPosts,
    },
  };
};

exports.getPost = async (postId, userId) => {
  const post = await Post.findById(postId).populate('userId', 'username email');

  if (!post) {
    throw new Error('Post not found');
  }

  const likesCount = await Like.countDocuments({ postId });
  const commentsCount = await Comment.countDocuments({ postId });
  const isLiked = await Like.exists({ postId, userId });

  return {
    id: post._id,
    imageUrl: post.imageUrl,
    caption: post.caption,
    user: {
      id: post.userId._id,
      username: post.userId.username,
    },
    likesCount,
    commentsCount,
    isLiked: !!isLiked,
    createdAt: post.createdAt,
  };
};

exports.getUserPosts = async (targetUserId, currentUserId, page = 1, limit = 10) => {
  const skip = (page - 1) * limit;
  
  const posts = await Post.find({ userId: targetUserId })
    .populate('userId', 'username email')
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const postsWithDetails = await Promise.all(
    posts.map(async (post) => {
      const likesCount = await Like.countDocuments({ postId: post._id });
      const commentsCount = await Comment.countDocuments({ postId: post._id });
      const isLiked = await Like.exists({ postId: post._id, userId: currentUserId });

      return {
        id: post._id,
        imageUrl: post.imageUrl,
        caption: post.caption,
        user: {
          id: post.userId._id,
          username: post.userId.username,
        },
        likesCount,
        commentsCount,
        isLiked: !!isLiked,
        createdAt: post.createdAt,
      };
    })
  );

  const totalPosts = await Post.countDocuments({ userId: targetUserId });

  return {
    posts: postsWithDetails,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalPosts / limit),
      totalPosts, 
    },
  };
};

exports.deletePost = async (postId, userId) => {
  const post = await Post.findById(postId);

  if (!post) {
    throw new Error('Post not found');
  }

  if (post.userId.toString() !== userId.toString()) {
    throw new Error('You can only delete your own posts');
  }

  await Like.deleteMany({ postId });
  await Comment.deleteMany({ postId });
  await Post.findByIdAndDelete(postId);

  return {
    message: 'Post deleted successfully',
  };
};


























































// const Post = require('../models/Post');
// const Follow = require('../models/Follow');
// const Like = require('../models/Like');
// const Comment = require('../models/Comment');

// exports.createPost = async (userId, postData) => {
//   const { imageUrl, caption } = postData;

//   const post = await Post.create({
//     userId,
//     imageUrl,
//     caption,
//   });

//   await post.populate('userId', 'username email');

//   return {
//     message: 'Post created successfully',
//     post: {
//       id: post._id,
//       imageUrl: post.imageUrl,
//       caption: post.caption,
//       user: {
//         id: post.userId._id,
//         username: post.userId.username,
//       },
//       createdAt: post.createdAt,
//     },
//   };
// };

// exports.getFeed = async (userId, page = 1, limit = 10) => {
//   const following = await Follow.find({ followerId: userId }).select('followingId');
//   const followingIds = following.map(f => f.followingId);

//   const skip = (page - 1) * limit;
//   const posts = await Post.find({ userId: { $in: followingIds } })
//     .populate('userId', 'username email')
//     .sort({ createdAt: -1 })
//     .skip(skip)
//     .limit(limit);

//   const postsWithDetails = await Promise.all(
//     posts.map(async (post) => {
//       const likesCount = await Like.countDocuments({ postId: post._id });
//       const commentsCount = await Comment.countDocuments({ postId: post._id });
//       const isLiked = await Like.exists({ postId: post._id, userId });

//       return {
//         id: post._id,
//         imageUrl: post.imageUrl,
//         caption: post.caption,
//         user: {
//           id: post.userId._id,
//           username: post.userId.username,
//         },
//         likesCount,
//         commentsCount,
//         isLiked: !!isLiked,
//         createdAt: post.createdAt,
//       };
//     })
//   );

//   const totalPosts = await Post.countDocuments({ userId: { $in: followingIds } });

//   return {
//     posts: postsWithDetails,
//     pagination: {
//       currentPage: page,
//       totalPages: Math.ceil(totalPosts / limit),
//       totalPosts,
//     },
//   };
// };

// exports.getPost = async (postId, userId) => {
//   const post = await Post.findById(postId).populate('userId', 'username email');

//   if (!post) {
//     throw new Error('Post not found');
//   }

//   const likesCount = await Like.countDocuments({ postId });
//   const commentsCount = await Comment.countDocuments({ postId });
//   const isLiked = await Like.exists({ postId, userId });

//   return {
//     id: post._id,
//     imageUrl: post.imageUrl,
//     caption: post.caption,
//     user: {
//       id: post.userId._id,
//       username: post.userId.username,
//     },
//     likesCount,
//     commentsCount,
//     isLiked: !!isLiked,
//     createdAt: post.createdAt,
//   };
// };

// exports.deletePost = async (postId, userId) => {
//   const post = await Post.findById(postId);

//   if (!post) {
//     throw new Error('Post not found');
//   }

//   if (post.userId.toString() !== userId.toString()) {
//     throw new Error('You can only delete your own posts');
//   }

//   await Like.deleteMany({ postId });
//   await Comment.deleteMany({ postId });
//   await Post.findByIdAndDelete(postId);

//   return {
//     message: 'Post deleted successfully',
//   };
// };