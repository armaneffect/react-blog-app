import React, { useState, useEffect, useRef } from 'react';
import useUser from '../hook/useUser';
import useAxios from '../hook/useAxios';
import Cookies from 'js-cookie'; // Ensure you have this package installed

const EditProfile = () => {
  const [image, setImage] = useState(null);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null);
  const axios = useAxios();
  const { user ,refetch} = useUser();

  useEffect(() => {
    if (user?.profile_url) {
      setImage(user.profile_url);
    }
  }, [user]);

  const handleImageChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setImage(URL.createObjectURL(selectedFile));
      setFile(selectedFile); // Save the actual file for formData
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    if (file) {
      formData.append('profile', file); // this is the actual image file
    }
    formData.append('name', e.target.name.value);
    formData.append('bio', e.target.bio.value);

    try {
      const response = await axios.post('/updateprofile', formData,{
        headers: {
          'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${Cookies.get('auth_token')}`, // Ensure you have the auth token
        },

      });

      if (response.status === 200) {
        console.log('✅ Profile updated successfully');
        // Optionally update UI or state
      
        setImage(null);
        setFile(null);
        refetch(); // Refetch user data
      } else {
        console.error('❌ Failed to update profile');
      }
    } catch (error) {
      console.error('❌ Error submitting form:', error);
    }
  };

  return (
    <div>
    
      <form
        onSubmit={handleSubmit}
        className="max-w-md mx-auto p-6 bg-white rounded-2xl shadow-md space-y-6"
      >
        <h2 className="text-2xl font-semibold text-center text-gray-700">Edit Profile</h2>

        {/* Profile image preview */}
        <div className="flex flex-col items-center space-y-2">
          <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-gray-300 shadow-sm">
            {image ? (
              <img src={image} alt="Profile Preview" className="object-cover w-full h-full" />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-400 text-sm">
                No Image
              </div>
            )}
          </div>
          <label className="text-sm font-medium text-gray-600">Upload Profile Photo</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            ref={fileInputRef}
            className="text-sm text-gray-500 file:mr-4 file:py-1 file:px-3 file:border file:rounded file:border-gray-300 file:bg-gray-50 hover:file:bg-gray-100"
          />
        </div>

        {/* Name */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-1">
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Enter your name"
            defaultValue={user.name || ''}
          />
        </div>

        {/* Bio */}
        <div>
          <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-1">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            rows="4"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Tell us something about yourself"
            defaultValue={user.bio || ''}
            style={{ resize: 'none' }}
          ></textarea>
        </div>

        {/* Submit */}
        <div className="text-center">
          <button
            type="submit"
            className="px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProfile;
