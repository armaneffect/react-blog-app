import useUser from "../hook/useUser";
import Mypost from "../pages/Mypost";
import profile from '../../src/assets/profile.png'
import { Link } from "react-router-dom";

const ProfilePage = () => {


    const {user} = useUser();

    return (
        <div className="max-w-7xl mx-auto mt-2">
            <div className="w-full bg-white shadow-lg rounded-2xl p-6 md:flex md:items-center md:space-x-8">
                {/* Profile Image */}
                <div className="flex overflow-hidden rounded-full w-32 h-32 justify-center md:justify-start">
                    <img
                        src={user?.profile_url ? user?.profile_url: profile }
                        alt="Profile"
                        className=" object-cover w-full h-full "
                    />
                </div>

                {/* User Info */}
                <div className="mt-6 md:mt-0 text-center md:text-left space-y-3">
                    <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
                    <p className="text-gray-600">{user?.email}</p>
                    <p className="text-sm text-gray-500">Bio: {user?.bio}</p>

                 

                    {/* Buttons */}
                    <div className="mt-4 flex justify-center md:justify-start space-x-4">
                        <Link to="/editProfile" className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600">
                            Edit Profile
                        </Link>

                    </div>
                </div>
            </div>
           
             <Mypost></Mypost>
          
        </div>
    );
};

export default ProfilePage;
