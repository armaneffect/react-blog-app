import React from 'react';

// A simple SVG icon component for the plus sign in the header.
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);

// The main component for the "Create New Post" form.
// It uses Tailwind CSS for styling to match the provided image.
const CreatePostForm = () => {
  return (
    // Main container to center the form on the page
    <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-3xl">
        
        {/* Form Header */}
        <div className="flex items-center mb-8">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
            <PlusIcon />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create New Post</h1>
        </div>

        {/* Form Element */}
        <form className="space-y-6">
          
          {/* Author, Email, and Avatar Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Author Field */}
            <div>
              <label htmlFor="author" className="block text-sm font-medium text-gray-700 mb-1">
                Author
              </label>
              <input
                type="text"
                id="author"
                value="ARMAN KHAN"
                disabled
                className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed text-gray-500"
              />
            </div>

            {/* Email and Avatar Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                        Email
                    </label>
                    <input
                        type="email"
                        id="email"
                        value="aharmankhan333@gi"
                        disabled
                        className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed text-gray-500"
                    />
                </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Avatar
                    </label>
                    <div className="flex items-center space-x-3 h-full">
                        <img 
                            src="https://placehold.co/40x40/a7f3d0/34d399?text=A" 
                            alt="User Avatar" 
                            className="w-10 h-10 rounded-full object-cover"
                            onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/40x40/cccccc/ffffff?text=U'; }}
                        />
                        <span className="text-xs text-gray-500">(Your profile image)</span>
                    </div>
                </div>
            </div>
          </div>

          {/* Post Title Field */}
          <div>
            <label htmlFor="postTitle" className="block text-sm font-medium text-gray-700 mb-1">
              Post Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="postTitle"
              placeholder="Enter a descriptive title"
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
          </div>

          {/* Post Content Field */}
          <div>
            <label htmlFor="postContent" className="block text-sm font-medium text-gray-700 mb-1">
              Post Content <span className="text-red-500">*</span>
            </label>
            <textarea
              id="postContent"
              rows="6"
              placeholder="Write your post content here..."
              required
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            ></textarea>
          </div>

              <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Image<span className="text-red-500">*</span></label>
                   <input
                       type="file"
                       accept="image/*"
                      
                       className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
                   />
               </div>

           {/* Tags Field */}
           <div >
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-1">
              Tags <span className="text-red-500">*</span>
            </label>
            <select
              id="tags"
              required
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            >
              <option value="">Select tags (up to 3)</option>
              <option value="tech">Technology</option>
              <option value="design">Design</option>
              <option value="react">React</option>
              <option value="tailwind">Tailwind CSS</option>
              <option value="development">Development</option>
            </select>
          </div>

          {/* Publish Button */}
          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-lg rounded-lg shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300"
            >
              Publish Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePostForm;