const postService = require('../services/postService');

exports.createPost = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const result = await postService.createPost(userId, req.body);
    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getFeed = async (req, res, next) => {
  try {
    const userId = req.user.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await postService.getFeed(userId, page, limit);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getPost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const userId = req.user.userId;
    const result = await postService.getPost(postId, userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.getUserPosts = async (req, res, next) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user.userId;
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const result = await postService.getUserPosts(userId, currentUserId, page, limit);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

exports.deletePost = async (req, res, next) => {
  try {
    const { postId } = req.params;
    const userId = req.user.userId;
    const result = await postService.deletePost(postId, userId);
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

























































// const postService = require('../services/postService');

// exports.createPost = async (req, res, next) => {
//   try {
//     const userId = req.user.userId;
//     const result = await postService.createPost(userId, req.body);
//     res.status(201).json({
//       success: true,
//       data: result,
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// exports.getFeed = async (req, res, next) => {
//   try {
//     const userId = req.user.userId;
//     const page = parseInt(req.query.page) || 1;
//     const limit = parseInt(req.query.limit) || 10;
//     const result = await postService.getFeed(userId, page, limit);
//     // res.status(200).json({
//     //   success: true
//     res.status(200).json({
//         success: true,
//         data: result,
//     });
//    } catch (error) {
//         next(error);
//     }
// }; 

// exports.getPost = async (req, res, next) => {
// try {
// const { postId } = req.params;
// const userId = req.user.userId;
// const result = await postService.getPost(postId, userId);
// res.status(200).json({
// success: true,
// data: result,
// });
// } catch (error) {
// next(error);
// }
// };
 

// exports.deletePost = async (req, res, next) => {
// try {
// const { postId } = req.params;
// const userId = req.user.userId;
// const result = await postService.deletePost(postId, userId);
// res.status(200).json({
// success: true,
// data: result,
// });
// } catch (error) {
// next(error);
// }
// };