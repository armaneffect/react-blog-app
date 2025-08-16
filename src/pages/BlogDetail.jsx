import { useParams } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import useAxios from '../hook/useAxios';
import Cookies from 'js-cookie';
import { useState } from 'react';
import { AiFillLike, AiOutlineLike } from 'react-icons/ai';
import useUser from '../hook/useUser';
import { Delete } from 'lucide-react';

const BlogDetail = () => {
  const { id } = useParams();
  const token = Cookies.get('auth_token');
  const [comment, setComment] = useState('');
  const axios = useAxios();

  
  const {user} = useUser();



  const { isPending, refetch, data: posts = [] } = useQuery({
    queryKey: ['post', id],
    queryFn: async () => {
      const res = await axios.get(`/post/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      return res.data.data;
    },
  });

  if (isPending) {
    return <h1 className="text-center text-xl font-semibold mt-10">Loading...</h1>;
  }
  if (!posts) {
    return <p className="p-10 text-center text-red-500">Blog not found.</p>;
  }

  const handleLike = () => {
    axios.post(`/like`, { post_id: id }, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (res.data.status === 200) refetch();
      });
  };

  const unhandleLike = () => {
    axios.delete(`/unlike/${id}`, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (res.data.status === 200) refetch();
      });
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
  
    axios.post(`/comment`, { post_id: id, comment }, { headers: { Authorization: `Bearer ${token}` } })
      .then(res => {
        if (res.data.status === 200) {
          refetch();
          setComment('');
        }
      });
  };

  const handleCommentDelete = async(commentId) => {
   const res= await axios.delete(`/comment/delete/${commentId}`, { headers: { Authorization: `Bearer ${token}` } })
    
    if (res.data.status === 200) {
      refetch();
    }
  };


  return (
    <div className="max-w-5xl mx-auto px-6 py-10 ">
      {/* Blog Image */}

<div className='border border-gray-200 rounded-lg shadow-lg p-6 bg-[#F6F7FF]'>


      <div className="mb-8 ">
        <img
          src={posts?.image_full_url}
          alt={posts?.title}
          className="rounded-lg shadow-md w-full max-h-[500px] object-cover"
        />
      </div>

      {/* Like Section */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">{posts?.title}</h1>

      </div>

      {/* Blog Content */}
      <p className="text-gray-700 leading-relaxed whitespace-pre-line mb-12">
        {posts?.body}
      </p>

              <div className="flex items-center my-5 gap-2 border-t pt-4 border-gray-300 ">
          {posts?.is_liked ? (
            <button
              onClick={unhandleLike}
            >
              <AiFillLike  className='text-red-500 text-3xl'/>
            </button>
          ) : (
            <button
              onClick={handleLike}
            
            >
              <AiOutlineLike className='text-red-500 text-3xl'/>
            </button>
          )}
          <span className="text-gray-700 font-semibold">{posts?.like_count} </span>
        </div>


      {/* Comments Section */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold mb-4">Comments ({posts?.comments?.length || 0})</h2>
        {posts?.comments?.length > 0 ? (
          <div className="space-y-4">
            {posts.comments.map(comment => (
              <div key={comment.id} className="border flex justify-between  items-center rounded-xl p-1 border-gray-200 pb-4  gap-3">
            <div>
               <div className='flex items-end p-2'>
                  <img
                  src={comment.user?.profile_url || '/profile.png'}
                  alt={comment.user_name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <p className="font-semibold">{comment.user_name}</p>
             </div>
                <div className='p-2'>
                 
                  <p className="text-gray-600">{comment.comment}</p>
                </div>
            </div>
            <div>

              {
                user?.id === comment.user_id && (
                  <button
                    onClick={() => handleCommentDelete(comment.id)}
                    className="text-red-500"
                  >
                    <Delete />
                  </button>
                )
              }

            </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No comments yet.</p>
        )}

        {/* Comment Form */}
        <form onSubmit={handleCommentSubmit} className="mt-6">
          <textarea
            value={comment}
            onChange={e => setComment(e.target.value)}
            className="border border-gray-300 p-3 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
            rows="4"
            placeholder="Write your comment..."
          />
          <button
            type="submit"
            disabled={!comment.trim()}
            className={`bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-lg mt-3 shadow ${!comment.trim() ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            Submit Comment
          </button>
        </form>
      </div>
      </div>
    </div>
  );
};

export default BlogDetail;
