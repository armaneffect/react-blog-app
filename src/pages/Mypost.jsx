
import BlogCard from '../components/BlogCard';
import Cookies from 'js-cookie'
import useUserPost from '../hook/useUserPost';
const Mypost = () => {

   

const {isPending,userposts} = useUserPost();

 

    if (isPending) {
        return <h1>is loding</h1>
    }
    return (

        <div>
            <div className="max-w-7xl mx-auto px-6 py-10">
                <h1 className="text-3xl font-bold mb-6">My Posts</h1>
                <div className="grid md:grid-cols-3 gap-6">
                    {
                        userposts && userposts.length > 0 ? (userposts.map(blog => (
                        <BlogCard key={blog.id} blog={blog} />
                    ))):  <h1 className='text-center'>Post Not Fund!</h1>



                    }
                    
                </div>
            </div>
        </div>

    );
};

export default Mypost;