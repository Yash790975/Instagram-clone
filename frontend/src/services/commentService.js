import api from './api';

const commentService = {
  // Add a comment to a post
  addComment: async (postId, text) => {
    try {
      const response = await api.post(`/comments/${postId}`, { text });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get comments for a post
  getPostComments: async (postId) => {
    try {
      const response = await api.get(`/comments/${postId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Delete a comment
  deleteComment: async (commentId) => {
    try {
      const response = await api.delete(`/comments/${commentId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default commentService;