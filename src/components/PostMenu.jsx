import React, { useState, useRef, useEffect } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import useUser from "../hook/useUser";
import useAxios from "../hook/useAxios";
import { toast } from "react-toastify";
import Cookies from 'js-cookie'; // ✅ Correct import
import usePost from "../hook/usePost";
import useUserPost from "../hook/useUserPost";
import { Navigate } from "react-router-dom";
import { BookmarkX } from "lucide-react";


// --- SVG Icons ---

const BanIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
    </svg>
);
const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
    </svg>
);


const TrashIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
);
const FlagIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21v-4m0 0V5a2 2 0 012-2h6.5l1 1H21l-3 6 3 6H8.5l-1-1H5a2 2 0 00-2 2zm9-13.5V9" />
    </svg>
);

const PostMenu = ({ blog }) => {
    const [isOpen, setIsOpen] = useState(false);
    const menuRef = useRef();
    const { user } = useUser();
    const axios = useAxios();
    const { refetch } = usePost();
    const { postrefetch } = useUserPost();

    const toggleMenu = () => setIsOpen(!isOpen);

    const [bookmarked, setBookmarked] = useState(blog?.is_bookmarked || false);

    // Close menu on outside click
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const postBookmark = async (id) => {

        if (!user) {
            toast.error('You need to be logged in to bookmark a post');
            return <Navigate to="/login" replace />; // Redirect to login if user is not logged in
        }



        const token = Cookies.get('auth_token');

        try {
            const response = await axios.post('/bookmark', { post_id: id }, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });
            if (response.data.status === 200) {
                toast.success('Post bookmarked successfully!');
                refetch();
                postrefetch();
                setBookmarked(true);
            } else {
                toast.error('Failed to bookmark post');
            }
            console.log(response.data);
        } catch (error) {
            console.error('Bookmark error:', error);
            toast.error('Something went wrong while bookmarking');
        }
    };

    const postdelete = async (id) => {
        const token = Cookies.get('auth_token');
        if (!token) {

            return <Navigate to="/login" replace />; // Redirect to login if token is not present
        }

        try {
            const response = await axios.delete(`/deletepost/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (response.data.status === 200) {
                toast.success('Post deleted successfully!');
                refetch()
                postrefetch();
            } else {
                toast.error('Failed to delete post');
            }

            console.log(response.data);

        } catch (error) {
            console.error('Delete error:', error);
            toast.error('Something went wrong while deleting');
        }
    }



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
                setBookmarked(false);
                refetch();
                postrefetch();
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
        <div className="relative inline-block text-left" ref={menuRef}>
            <button
                onClick={toggleMenu}
                className="p-2 rounded-full hover:bg-gray-200"
            >
                <BsThreeDotsVertical />
            </button>

            {isOpen && (
                <div className="absolute right-0 z-10 w-56 mt-2 origin-top-right bg-white border border-gray-200 rounded-md shadow-lg">
                    <ul className="py-1 text-sm text-gray-700">

                        <button className="w-full  text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"><BanIcon /> Not Interested</button>
                        {
                            bookmarked ? (
                                <li onClick={() => postUnbookmark(blog?.id)} className="px-4 py-2 flex items-center gap-1 hover:bg-gray-100 cursor-pointer">  <BookmarkX></BookmarkX> Remove to Save</li>
                            ) : (
                                <button onClick={() => postBookmark(blog?.id)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"><SaveIcon /> Save Post</button>
                            )
                        }
                        {
                            blog?.user_id === user?.id ? <button onClick={()=>postdelete(blog?.id)} className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center"><TrashIcon /> Delete Post</button>: ""

                        }

                        <button className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center"><FlagIcon /> Report</button>
                    </ul>
                </div>
            )}
        </div>
    );
};

export default PostMenu;
