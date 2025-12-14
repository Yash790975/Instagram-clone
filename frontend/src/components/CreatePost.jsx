import React, { useState } from 'react';
import postService from '../services/postService';
import toast from 'react-hot-toast';
import { isValidUrl } from '../utils/helpers';

const CreatePost = ({ onPostCreated, onCancel }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setImageError(false);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleSubmit = async () => {
    // Validation
    if (!imageUrl.trim()) {
      toast.error('Please provide an image URL');
      return;
    }

    if (!isValidUrl(imageUrl)) {
      toast.error('Please provide a valid URL');
      return;
    }

    if (imageError) {
      toast.error('The image URL is not valid or cannot be loaded');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await postService.createPost({
        imageUrl: imageUrl.trim(),
        caption: caption.trim()
      });

      if (response.success) {
        toast.success('Post created successfully!');
        setImageUrl('');
        setCaption('');
        if (onPostCreated) onPostCreated();
      }
    } catch (error) {
      toast.error(error.message || 'Failed to create post');
    }
    setIsSubmitting(false);
  };

  return (
    <div className="bg-white rounded-lg border border-gray-300 p-6 max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Create New Post</h2>
        {onCancel && (
          <button
            onClick={onCancel}
            className="text-gray-500 hover:text-gray-700"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      <div className="space-y-4">
        {/* Image URL Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Image URL
          </label>
          <input
            type="url"
            value={imageUrl}
            onChange={handleImageUrlChange}
            placeholder="https://example.com/image.jpg"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {imageError && (
            <p className="text-red-500 text-sm mt-1">Failed to load image. Please check the URL.</p>
          )}
        </div>

        {/* Image Preview */}
        {imageUrl && !imageError && (
          <div className="relative">
            <img
              src={imageUrl}
              alt="Preview"
              onError={handleImageError}
              className="w-full max-h-96 object-cover rounded-lg"
            />
          </div>
        )}

        {/* Caption Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Caption
          </label>
          <textarea
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Write a caption..."
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <p className="text-sm text-gray-500 mt-1">
            {caption.length} / 2200 characters
          </p>
        </div>

        {/* Submit Button */}
        <button
          onClick={handleSubmit}
          disabled={isSubmitting || !imageUrl || imageError}
          className="w-full bg-blue-500 text-white py-3 rounded-lg font-semibold hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition"
        >
          {isSubmitting ? 'Creating Post...' : 'Share Post'}
        </button>
      </div>
    </div>
  );
};

export default CreatePost;