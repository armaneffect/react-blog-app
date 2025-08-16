import { useQuery } from '@tanstack/react-query';
import useAxios from './useAxios';
import Cookies from 'js-cookie'; // ✅ Correct import

const useUser = () => {
  const axios = useAxios();

  const { isPending, error, data: user = [] , refetch } = useQuery({
    queryKey: ['user'], // ✅ Better naming
    queryFn: async () => {
      const token = Cookies.get('auth_token');
      if (token) {
        const res = await axios.get('/user', {
          headers: {
            Authorization: `Bearer ${token}`, // ✅ Fixed spelling
          },
        });
        return res.data;
      }else{
        return false;
      }



    },
  });

  return { isPending, error, user , refetch};
};

export default useUser;
