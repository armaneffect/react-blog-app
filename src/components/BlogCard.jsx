import { Link } from 'react-router-dom';
import PostMenu from './PostMenu';
import { Camera, Eye, ThumbsUp } from 'lucide-react';
import { AiFillLike } from "react-icons/ai";


// Using inline SVGs is a great way to include icons without extra dependencies.

const MoreHorizontalIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h.01M12 12h.01M19 12h.01" />
  </svg>
);

const ThumbsUpIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.085a2 2 0 00-1.736.97l-2.714 4.224a2 2 0 00-.243 1.022V20m7-10h-6" />
  </svg>
);

const EyeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
  </svg>
);




const BlogCard = ({ blog }) => {


  const { image_full_url, title, view, body } = blog;

  if (!blog) {
    return <div className="p-4 text-gray-500">Loading...</div>;
  }



  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden transition-transform duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col">
      {/* Optional Card Image */}

      <Link to={`/blog/${blog.id}`}>
            {image_full_url && <img src={image_full_url} alt={title} className="w-full h-48 object-cover shadow-sm" onError={(e) => { e.target.onerror = null; e.target.src = 'https://placehold.co/600x400/cccccc/ffffff?text=Image+Not+Found'; }} />}

      </Link>

      <div className="p-5 flex flex-col flex-grow">
        {/* Card Header */}
        <div className="flex justify-between items-start mb-3">
          <Link to={`/blog/${blog.id}`}>

            <h3 className="text-lg font-bold hover:text-cyan-900 cursor-pointer text-gray-800 leading-tight"
              style={{
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
              }}
            >
              {title}
            </h3>
          </Link>
          <button className="text-gray-400 hover:text-gray-600">
            <PostMenu blog={blog} />
          </button>
        </div>

        {/* Card Excerpt */}
        <p className="text-gray-600 text-sm mb-4 flex-grow" style={{
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
        }} >
          {body}
        </p>

        {/* Author Info */}
        <div className="flex items-center mb-4">
          <img src={blog?.user?.profile_url || '/default-avatar.png'} alt={blog?.user?.name || 'User'} className="w-10 h-10 rounded-full mr-3 object-cover" onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/40x40/a7f3d0/34d399?text=${ blog?.user?.name?.charAt(0) || 'U'}`;}} />
          
          <div>
            <p className="font-semibold text-gray-700 text-sm">{blog?.user?.name}</p>
            <p className="text-gray-500 text-xs">{new Date(blog?.created_at).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Card Footer with Stats */}
        <div className="border-t border-gray-100 pt-3 flex justify-between items-center text-gray-500">
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-1 text-blue-500 hover:text-blue-600">
              <ThumbsUpIcon />
              <span className="text-sm font-semibold">{blog.like_count}</span>
            </button>
          </div>
          <div className="flex items-center space-x-1">
            <EyeIcon />
            <span className="text-sm">{view}</span>
          </div>
        </div>
      </div>
    </div>
  );












  //   return (

  //     <div className="bg-[#F6F7FF] rounded-lg shadow-md p-3 hover:shadow-lg transition">
  //       <div className='flex justify-end'><PostMenu blog={blog} /></div>
  //       <div className='h-40 overflow-hidden shadow-sm'>
  //         <img
  //         src={blog?.image_full_url || '/default.jpg'}
  //         alt={blog.title}
  //         className="rounded-md w-full h-full object-cover"
  //       />
  //     </div>
  //     <div className="mt-4 flex items-center space-x-3">
  //       <img
  //         src={blog?.user?.profile_url || `/profile.png`}
  //         alt={blog.user?.name || 'User'}
  //         className="w-10 h-10 rounded-full object-cover"
  //       />
  //       <div>
  //         <h3 className="text-sm font-semibold text-gray-800">
  //           {blog.user?.name || 'Anonymous'}
  //         </h3>
  //         <p className="text-xs text-gray-500">
  //           {new Date(blog.created_at).toLocaleDateString()}
  //         </p>
  //       </div>
  //     </div>
  //     <h2 className="text-lg font-semibold mt-3 mb-2"  style={{
  //         display: '-webkit-box',
  //         WebkitLineClamp: 2,
  //         WebkitBoxOrient: 'vertical',
  //         overflow: 'hidden',
  //       }} title={blog.title}>
  //       {blog.title}
  //     </h2>
  //     <p
  //       className="text-gray-600 mb-4"
  //       style={{
  //         display: '-webkit-box',
  //         WebkitLineClamp: 2,
  //         WebkitBoxOrient: 'vertical',
  //         overflow: 'hidden',
  //       }}
  //     >
  //       {blog.body}
  //     </p>
  //     <div className='flex justify-between text-sm text-gray-500'>


  //       <div className='flex items-center  border border-[#E0E4FF] rounded-xl bg-[#F0F4FF]  px-2'>
  //         <span className='flex items-center text-md text-cyan-500'>{blog.like_count}</span>
  //         <AiFillLike className='mx-1' color="#7F77FF" size={20} />
  //       </div>
  //       <div className='flex items-center  border border-[#E0E4FF] rounded-xl bg-[#F0F4FF]  px-2'>
  //         <span className='flex items-center text-md text-cyan-500'>{blog.view}</span>
  //        <Eye className='mx-1' color="red" size={20} />
  //       </div>

  //     </div>
  //   </div>


  // );
}
export default BlogCard;
