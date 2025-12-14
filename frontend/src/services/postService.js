import api from './api';

const postService = {
  // Create a new post
  createPost: async (postData) => {
    try {
      const response = await api.post('/posts', postData);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get feed posts
  getFeed: async (page = 1, limit = 10) => {
    try {
      const response = await api.get(`/posts/feed?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get single post
  getPost: async (postId) => {
    try {
      const response = await api.get(`/posts/${postId}`);
      return response.data;
    } catch (error) { 
      throw error.response?.data || error;
    }
  },

  // Get user posts
  getUserPosts: async (userId, page = 1, limit = 10) => {
    try {
      const response = await api.get(`/posts/user/${userId}?page=${page}&limit=${limit}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    } 
  },

  // Delete post
  deletePost: async (postId) => {
    try {
      const response = await api.delete(`/posts/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default postService;
































































// import api from './api';

// const postService = {
//   // Create a new post
//   createPost: async (postData) => {
//     try {
//       const response = await api.post('/posts', postData);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   },

//   // Get feed posts
//   getFeed: async (page = 1, limit = 10) => {
//     try {
//       const response = await api.get(`/posts/feed?page=${page}&limit=${limit}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   },

//   // Get single post
//   getPost: async (postId) => {
//     try {
//       const response = await api.get(`/posts/${postId}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   },

//   // Delete post
//   deletePost: async (postId) => {
//     try {
//       const response = await api.delete(`/posts/${postId}`);
//       return response.data;
//     } catch (error) {
//       throw error.response?.data || error;
//     }
//   }
// };

// export default postService;