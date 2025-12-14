import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import CommentList from '../components/CommentList';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAuth } from '../context/AuthContext';
import postService from '../services/postService';
import likeService from '../services/likeService';
import toast from 'react-hot-toast';
import { formatRelativeTime } from '../utils/helpers';

const PostDetail = () => {
  const { postId } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [isLiked, setIsLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPost();
  }, [postId]);

  const fetchPost = async () => {
    try {
      const response = await postService.getPost(postId);
      if (response.success) {
        const postData = response.data.post;
        setPost(postData);
        setIsLiked(postData.isLiked || false);
        setLikesCount(postData.likesCount || 0);
      }
    } catch (error) {
      toast.error('Failed to load post');
      navigate('/');
    }
    setLoading(false);
  };

  const handleLike = async () => {
    try {
      if (isLiked) {
        await likeService.unlikePost(postId);
        setIsLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } else {
        await likeService.likePost(postId);
        setIsLiked(true);
        setLikesCount(prev => prev + 1);
      }
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleDeletePost = async () => {
    if (window.confirm('Are you sure you want to delete this post?')) {
      try {
        const response = await postService.deletePost(postId);
        if (response.success) {
          toast.success('Post deleted');
          navigate('/profile');
        }
      } catch (error) {
        toast.error('Failed to delete post');
      }
    }
  };

  if (loading) {
    return (
      <>
        <Navbar />
        <LoadingSpinner fullScreen />
      </>
    );
  }

  if (!post) {
    return (
      <>
        <Navbar />
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <p className="text-gray-600">Post not found</p>
        </div>
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="bg-white rounded-lg border border-gray-300 overflow-hidden">
          <div className="grid md:grid-cols-2 gap-0">
            {/* Image Section */}
            <div className="bg-black flex items-center justify-center">
              <img
                src={post.imageUrl}
                alt={post.caption}
                className="w-full h-full object-contain max-h-[600px]"
              />
            </div>

            {/* Details Section */}
            <div className="flex flex-col h-full">
              {/* Post Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-300">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold">
                    {post.user?.username?.[0]?.toUpperCase() || 'U'}
                  </div>
                  <span className="font-semibold">{post.user?.username || 'Unknown'}</span>
                </div>
                {post.user?.id === user?.id && (
                  <button
                    onClick={handleDeletePost}
                    className="text-red-500 hover:text-red-700"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>

              {/* Comments Section */}
              <div className="flex-1 overflow-y-auto p-4">
                {/* Caption */}
                <div className="mb-6">
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                      {post.user?.username?.[0]?.toUpperCase() || 'U'}
                    </div>
                    <div>
                      <span className="font-semibold mr-2">{post.user?.username}</span>
                      <span className="text-gray-800">{post.caption}</span>
                      {post.createdAt && (
                        <p className="text-xs text-gray-400 mt-1">
                          {formatRelativeTime(post.createdAt)}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Comments */}
                <CommentList postId={postId} />
              </div>

              {/* Actions Footer */}
              <div className="border-t border-gray-300 p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center space-x-4">
                    <button onClick={handleLike} className="hover:opacity-70">
                      {isLiked ? (
                        <svg className="w-7 h-7 text-red-500" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                        </svg>
                      ) : (
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                      )}
                    </button>
                    <button className="hover:opacity-70">
                      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </button>
                  </div>
                  <button className="hover:opacity-70">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                    </svg>
                  </button>
                </div>
                <p className="font-semibold text-sm">
                  {likesCount} {likesCount === 1 ? 'like' : 'likes'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PostDetail;