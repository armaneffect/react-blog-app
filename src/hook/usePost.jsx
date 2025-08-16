// usePost.js

import { useQuery } from "@tanstack/react-query";
import useAxios from "./useAxios";

import Cookies from 'js-cookie';
import useUser from "./useUser";
import { useSearchParams } from "react-router-dom";

export default function usePost(page) {
  const axios = useAxios();

  const token = Cookies.get('auth_token')
  const {user} = useUser();
  const [searchParams] = useSearchParams();
  const query = searchParams.get('search') || '';

  const url = !user ? `/posts/public?page=${page}&search=${query}` : `/posts?page=${page}&search=${query}`;
  console.log(url);



  const {
    isPending,
    isError,
    error,
    data = {},
    refetch,
  } = useQuery({
    queryKey: ['posts', page, query],
    queryFn: async () => {
      const res = await axios.get(url, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      return res.data.data; // Laravel pagination object
    },
    keepPreviousData: true,
    staleTime: 1000 * 60 * 1,
  });

  return {
    isPending,
    isError,
    error,
    posts: data, // <-- এখানে rename করে পাঠানো
    refetch,
  };
}
