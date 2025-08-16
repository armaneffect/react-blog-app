import { useQuery } from '@tanstack/react-query';
import React from 'react';
import useAxios from './useAxios';
import Cookies from 'js-cookie';

const useUserPost = () => {
    const axios = useAxios();
    const { isPending, data: userposts = [],refetch:postrefetch  } = useQuery({
        queryKey: ['userpost'],
        queryFn: async () => {
            const token = Cookies.get('auth_token');
            if (!token) {
                return []; // Return empty array if no token
            }

            const res = await axios.get('/myposts', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
            console.log(res.data.data)
            return res.data.data;
        },

    });


    return {isPending,userposts,postrefetch}
};

export default useUserPost;