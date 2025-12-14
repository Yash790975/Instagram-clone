import api from './api';

const likeService = {
  // Like a post
  likePost: async (postId) => {
    try {
      const response = await api.post(`/likes/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Unlike a post
  unlikePost: async (postId) => {
    try {
      const response = await api.delete(`/likes/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get post likes
  getPostLikes: async (postId) => {
    try {
      const response = await api.get(`/likes/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default likeService;