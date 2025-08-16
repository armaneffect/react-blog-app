import React, { useEffect, useState } from 'react';
import useAxios from '../hook/useAxios';
import Cookies from 'js-cookie';
import BlogCard from '../components/BlogCard';
import BookmarkCard from '../components/BookmarkCard';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Bookmarks = () => {

  

    const [bookmarkedPosts, setBookmarkedPosts] = useState([]);
       
    const axios = useAxios();

    const fetchBookmarkedPosts = async () => {
        try {
            const response = await axios.get('/bookmarks', {
                headers:
                {
                    Authorization: `Bearer ${Cookies.get('auth_token')}`
                }
            });
            setBookmarkedPosts(response.data.data);
            console.log(response.data.data);

            
        } catch (error) {
            console.error('Error fetching bookmarked posts:', error);
        }
    };

    useEffect(() => {
        fetchBookmarkedPosts();
    }, []);

        const postUnbookmark = async (id) => {
        const token = Cookies.get('auth_token');
        if (!token) {
            return <Navigate to="/login" replace />; // Redirect to login if token is not present
        }

        try {
            const response = await axios.delete(`/unbookmark/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.data.status === 200) {
                toast.success('Post unbookmarked successfully!');
                setBookmarkedPosts(prevPosts => prevPosts.filter(post => post.post_id !== id));
               
               
            } else {
                toast.error('Failed to unbookmark post');
            }

            console.log(response.data);

        } catch (error) {
            console.error('Unbookmark error:', error);
            toast.error('Something went wrong while unbookmarking');
        }
    };

    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4 mt-2">Your Bookmarked Posts</h1>


            <div className="overflow-x-auto">
                <table className="table">
                    {/* head */}

                    {
                        bookmarkedPosts && bookmarkedPosts.length > 0 ? (bookmarkedPosts.map(bookmark => (
                            <tbody>
                                {/* row 1 */}


                                <tr>
                                   
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar">
                                                <div className="mask mask-squircle h-12 w-12">
                                                    <img
                                                        src={bookmark.post.image_full_url || '/default.jpg'}
                                                        alt="Avatar Tailwind CSS Component" />
                                                </div>
                                            </div>
                                            <div>
                                                <div className="font-bold">{bookmark.post.title}</div>

                                            </div>
                                        </div>
                                    </td>
                                    <td>
                                     <Link className='btn btn-ghost' to={`/blog/${bookmark.post_id}`} >view</Link>
                                    </td>
                                    <td><div className="badge badge-success">Bookmarked</div></td>
                                    <th>
                                        <button onClick={() => postUnbookmark(bookmark.post_id)} className="btn btn-ghost ">Unbookmark</button>
                                    </th>
                                </tr>

                            </tbody>


                        ))) : <h1 className='text-center'>Post Not Found!</h1>



                    }

                </table>
            </div>

        </div>

    );
};

export default Bookmarks;