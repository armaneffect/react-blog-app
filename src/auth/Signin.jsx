
import { useNavigate } from 'react-router-dom';
import useAxios from '../hook/useAxios';
import Cookies from 'js-cookie';
import useUser from '../hook/useUser';
import { toast } from 'react-toastify';



const Signin = () => {
    const axios = useAxios();
    
  const {refetch } = useUser();

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const email = e.target.email.value;
        const password = e.target.password.value;

        const payload = {
            email,
            password
        };

        try {
            const response = await axios.post('/signin', payload);

            const token = response.data.token;

            if (response.data.status === 200) {
                Cookies.set('auth_token', token, { expires: 7 });
                e.target.reset();
                refetch();
                navigate('/')
            }

            if (response.data.status === 404) {
                toast.error('incaret passwor or email')
            }


            // Optionally redirect or show a message
        } catch (error) {
            console.log('Signup Error:', error.response?.data || error.message);
        }
    };



    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="bg-white p-8 rounded shadow-md w-full max-w-md">
                <h2 className="text-2xl font-bold mb-6 text-center">Sign Up</h2>
                <form onSubmit={handleSubmit} className="space-y-4">

                    <div>
                        <label className="block text-sm font-medium text-gray-700">Email</label>
                        <input
                            type="email"
                            name="email"
                            required

                            className="w-full border border-gray-300 p-2 rounded mt-1"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Password</label>
                        <input
                            type="password"
                            name="password"
                            required
                            className="w-full border border-gray-300 p-2 rounded mt-1"
                        />
                    </div>
                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-200"
                    >
                        Sign in
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Signin;