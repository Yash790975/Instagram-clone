import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import likeService from '../services/likeService';
import commentService from '../services/commentService';
import toast from 'react-hot-toast';
import { formatRelativeTime } from '../utils/helpers';

const PostCard = ({ post, onUpdate }) => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isLiked, setIsLiked] = useState(post.isLiked || false);
  const [likesCount, setLikesCount] = useState(post.likesCount || 0);
  const [commentsCount, setCommentsCount] = useState(post.commentsCount || 0);
  const [showComments, setShowComments] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState(post.comments || []);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLike = async () => {
    try {
      if (isLiked) {
        await likeService.unlikePost(post.id);
        setIsLiked(false);
        setLikesCount(prev => Math.max(0, prev - 1));
      } else {
        await likeService.likePost(post.id);
        setIsLiked(true);
        setLikesCount(prev => prev + 1);
      }
    } catch (error) {
      toast.error('Failed to update like');
    }
  };

  const handleComment = async () => {
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await commentService.addComment(post.id, commentText);
      if (response.success) {
        const newComment = response.data.comment;
        setComments(prev => [newComment, ...prev]);
        setCommentsCount(prev => prev + 1);
        setCommentText('');
        toast.success('Comment added');
        if (onUpdate) onUpdate();
      }
    } catch (error) {
      toast.error('Failed to add comment');
    }
    setIsSubmitting(false);
  };

  const handleShowComments = async () => {
    if (!showComments && comments.length === 0) {
      try {
        const response = await commentService.getPostComments(post.id);
        if (response.success) {
          setComments(response.data.comments || []);
        }
      } catch (error) {
        toast.error('Failed to load comments');
      }
    }
    setShowComments(!showComments);
  };

  return (
    <div className="bg-white border border-gray-300 rounded-lg mb-4">
      {/* Post Header */}
      <div className="flex items-center justify-between p-3">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
            {post.user?.username?.[0]?.toUpperCase() || 'U'}
          </div>
          <span className="font-semibold text-sm">{post.user?.username || 'Unknown'}</span>
        </div>
        <button className="text-gray-600">
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
            <circle cx="12" cy="5" r="2" />
            <circle cx="12" cy="12" r="2" />
            <circle cx="12" cy="19" r="2" />
          </svg>
        </button>
      </div>

      {/* Post Image */}
      <img
        src={post.imageUrl}
        alt={post.caption}
        className="w-full max-h-[600px] object-cover cursor-pointer"
        onClick={() => navigate(`/post/${post.id}`)}
      />

      {/* Post Actions */}
      <div className="p-3">
        <div className="flex items-center justify-between mb-3">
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
            <button onClick={handleShowComments} className="hover:opacity-70">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
            </button>
            <button className="hover:opacity-70">
              <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
            </button>
          </div>
          <button className="hover:opacity-70">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
          </button>
        </div>

        {/* Likes Count */}
        <p className="font-semibold text-sm mb-2">
          {likesCount} {likesCount === 1 ? 'like' : 'likes'}
        </p>

        {/* Caption */}
        <div className="mb-2">
          <span className="font-semibold text-sm mr-2">{post.user?.username}</span>
          <span className="text-sm">{post.caption}</span>
        </div>

        {/* View Comments */}
        {commentsCount > 0 && !showComments && (
          <button
            onClick={handleShowComments}
            className="text-gray-500 text-sm mb-2 hover:text-gray-700"
          >
            View all {commentsCount} comments
          </button>
        )}

        {/* Comments List */}
        {showComments && (
          <div className="mt-2 space-y-2 max-h-60 overflow-y-auto mb-2">
            {comments.map((comment) => (
              <div key={comment.id} className="text-sm">
                <span className="font-semibold mr-2">{comment.user?.username}</span>
                <span>{comment.text}</span>
              </div>
            ))}
          </div>
        )}

        {/* Time */}
        {post.createdAt && (
          <p className="text-xs text-gray-400 mb-2">
            {formatRelativeTime(post.createdAt)}
          </p>
        )}

        {/* Add Comment */}
        <div className="flex items-center pt-3 border-t border-gray-200">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && !isSubmitting && handleComment()}
            className="flex-1 outline-none text-sm"
            disabled={isSubmitting}
          />
          {commentText.trim() && (
            <button
              onClick={handleComment}
              disabled={isSubmitting}
              className="text-blue-500 font-semibold text-sm hover:text-blue-700 disabled:opacity-50"
            >
              {isSubmitting ? 'Posting...' : 'Post'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default PostCard;