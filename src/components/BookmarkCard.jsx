import React, { useState } from 'react';

function BookmarkCard({ bookmark }) {
  const [isBookmarked, setIsBookmarked] = useState(false);
    const post = bookmark.post;


  const handleBookmarkClick = () => {
    setIsBookmarked(!isBookmarked);
    // Here you would also add logic to update your data,
    // e.g., by calling a prop function like `onBookmarkToggle(itemId, !isBookmarked)`
  };

  return (
    <div className="bookmark-card">
      {post.image_full_url && <img src={post.image_full_url} alt={post.title} className="card-image" />}
      <div className="card-content">
        <h3 className="card-title">{post.title}</h3>
        <p className="card-description">{post.body}</p>
        <button onClick={handleBookmarkClick} className="bookmark-button">
          {isBookmarked ? 'Unbookmark' : 'Bookmark'} 🌟 {/* Or use an icon component */}
        </button>
      </div>
    </div>
  );
}

export default BookmarkCard;


