import { useState } from 'react';
import BlogCard from '../components/BlogCard';
import Hero from '../components/Hero';
import usePost from '../hook/usePost';

const Home = () => {
  const [page, setPage] = useState(1);






  const { posts, isPending } = usePost(page );

 

  const blogs = posts?.data || []; // পোস্টগুলা
  const currentPage = posts?.current_page || 1;
  const hasNext = posts?.next_page_url !== null;
  const hasPrev = posts?.prev_page_url !== null;




  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <Hero />
      <h1 className="text-3xl font-bold mb-6">Latest Posts</h1>


          

          {
            isPending ? (
              <div className="text-center mt-10">
                <p>Loading...</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {blogs.map(blog => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>
            )}

          
   

  

      {/* Pagination */}
      <div className="flex justify-center mt-10">
        <div className="join">
          <button
            onClick={() => setPage(p => p - 1)}
            disabled={!hasPrev}
            className="join-item btn"
          >
            «
          </button>
          <button className="join-item btn">Page {currentPage}</button>
          <button
            onClick={() => setPage(p => p + 1)}
            disabled={!hasNext}
            className="join-item btn"
          >
            »
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
