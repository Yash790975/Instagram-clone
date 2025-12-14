 import api from './api';

const followService = {
  // Follow a user
  followUser: async (userId) => {
    try {
      const response = await api.post(`/follow/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Unfollow a user
  unfollowUser: async (userId) => {
    try {
      const response = await api.delete(`/follow/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get user's followers
  getFollowers: async (userId) => {
    try {
      const response = await api.get(`/follow/followers/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  // Get users that user is following
  getFollowing: async (userId) => {
    try {
      const response = await api.get(`/follow/following/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  }
};

export default followService;