import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import commentService from '../services/commentService';
import toast from 'react-hot-toast';
import { formatRelativeTime } from '../utils/helpers';
import LoadingSpinner from './LoadingSpinner';

const CommentList = ({ postId }) => {
  const { user } = useAuth();
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchComments();
  }, [postId]);

  const fetchComments = async () => {
    try {
      const response = await commentService.getPostComments(postId);
      if (response.success) {
        setComments(response.data.comments || []);
      }
    } catch (error) {
      toast.error('Failed to load comments');
    }
    setLoading(false);
  };

  const handleAddComment = async () => {
    if (!commentText.trim()) return;

    setIsSubmitting(true);
    try {
      const response = await commentService.addComment(postId, commentText);
      if (response.success) {
        setComments(prev => [response.data.comment, ...prev]);
        setCommentText('');
        toast.success('Comment added');
      }
    } catch (error) {
      toast.error('Failed to add comment');
    }
    setIsSubmitting(false);
  };

  const handleDeleteComment = async (commentId) => {
    try {
      const response = await commentService.deleteComment(commentId);
      if (response.success) {
        setComments(prev => prev.filter(c => c.id !== commentId));
        toast.success('Comment deleted');
      }
    } catch (error) {
      toast.error('Failed to delete comment');
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div className="space-y-4">
      {/* Add Comment */}
      <div className="flex items-center space-x-3 pb-4 border-b">
        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
          {user?.username?.[0]?.toUpperCase() || 'U'}
        </div>
        <input
          type="text"
          placeholder="Add a comment..."
          value={commentText}
          onChange={(e) => setCommentText(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !isSubmitting && handleAddComment()}
          className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:border-blue-500"
          disabled={isSubmitting}
        />
        {commentText.trim() && (
          <button
            onClick={handleAddComment}
            disabled={isSubmitting}
            className="px-4 py-2 bg-blue-500 text-white rounded-full font-semibold hover:bg-blue-600 disabled:opacity-50"
          >
            {isSubmitting ? 'Posting...' : 'Post'}
          </button>
        )}
      </div>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.length === 0 ? (
          <p className="text-center text-gray-500 py-8">No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                {comment.user?.username?.[0]?.toUpperCase() || 'U'}
              </div>
              <div className="flex-1">
                <div className="bg-gray-100 rounded-lg px-4 py-2">
                  <p className="font-semibold text-sm">{comment.user?.username}</p>
                  <p className="text-sm text-gray-800">{comment.text}</p>
                </div>
                <div className="flex items-center space-x-4 mt-1 px-4">
                  <span className="text-xs text-gray-500">
                    {formatRelativeTime(comment.createdAt)}
                  </span>
                  {comment.user?.id === user?.id && (
                    <button
                      onClick={() => handleDeleteComment(comment.id)}
                      className="text-xs text-red-500 hover:text-red-700"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentList;