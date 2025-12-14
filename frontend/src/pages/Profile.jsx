import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import postService from '../services/postService';
import followService from '../services/followService';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [stats, setStats] = useState({
    postsCount: 0,
    followers: 0,
    following: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const [userPostsResponse, followersResponse, followingResponse] = await Promise.all([
        postService.getUserPosts(user.id, 1, 50),
        followService.getFollowers(user.id),
        followService.getFollowing(user.id)
      ]);

      const userPosts = userPostsResponse.data?.posts || [];

      console.log(userPosts);

      setPosts(userPosts);
      setStats({
        postsCount: userPostsResponse.data?.pagination?.totalPosts || 0,
        followers: followersResponse.data?.followers?.length || 0,
        following: followingResponse.data?.following?.length || 0
      });
    } catch (error) {
      toast.error('Failed to load profile');
      console.error('Profile fetch error:', error);
    }
    setLoading(false);
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <LoadingSpinner fullScreen />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Profile Header */}
        <div className="bg-white rounded-lg border border-gray-300 p-8 mb-8">
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-8">
            {/* Avatar */}
            <div className="w-32 h-32 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white text-5xl font-bold flex-shrink-0">
              {user?.username?.[0]?.toUpperCase() || 'U'} 
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex flex-col md:flex-row md:items-center space-y-4 md:space-y-0 md:space-x-6 mb-6">
                <h1 className="text-2xl font-light">{user?.username}</h1>
                <button
                  onClick={() => navigate('/create')}
                  className="px-6 py-1.5 bg-blue-500 text-white rounded-lg font-semibold hover:bg-blue-600 text-sm"
                >
                  Create Post
                </button>
              </div>

              {/* Stats */}
              <div className="flex justify-center md:justify-start space-x-8 mb-6">
                <div className="text-center">
                  <span className="font-semibold text-lg">{stats.postsCount}</span>
                  <p className="text-gray-600 text-sm">posts</p>
                </div>
                <div className="text-center cursor-pointer">
                  <span className="font-semibold text-lg">{stats.followers}</span>
                  <p className="text-gray-600 text-sm">followers</p>
                </div>
                <div className="text-center cursor-pointer">
                  <span className="font-semibold text-lg">{stats.following}</span>
                  <p className="text-gray-600 text-sm">following</p>
                </div>
              </div>

              {/* Bio */}
              <div>
                <p className="font-semibold">{user?.email}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="border-t border-gray-300 pt-8">
          <div className="flex justify-center mb-4">
            <button className="flex items-center space-x-2 text-sm font-semibold border-t-2 border-black pt-3">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
              </svg>
              <span>POSTS</span>
            </button>
          </div>

          {posts.length === 0 ? (
            <div className="text-center py-12">
              <svg
                className="mx-auto h-16 w-16 text-gray-400 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <h3 className="text-2xl font-light mb-2">No Posts Yet</h3>
              <p className="text-gray-600">When you share photos, they'll appear on your profile.</p>
            </div>
          ) : (
            
            <div className="grid grid-cols-3 gap-1 md:gap-6">
              {posts.map((post) => (
                <div className="flex-col shadow-lg" >
                <div
                  key={post.id}
                  className="aspect-square cursor-pointer group relative overflow-hidden"
                  // onClick={() => navigate(`/post/${post.imageUrl}`)}
                >
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* <span className="font-semibold">{post.comments || 0}</span> */}
                  {/* {console.log(post)} */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition flex items-center justify-center">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition flex items-center space-x-6">
                      <div className="flex items-center space-x-2">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                        <span className="font-semibold">{post.likesCount || 0}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                        <span className="font-semibold">{post.commentsCount || 0}</span>
                      </div>
                    </div>
                  </div>

                  {/* <p className='bg-black w-full h-[50px]'>{post.caption}</p> */}
                </div>
                <p className=' border border-gray-400 w-full p-1'>{post.caption}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;