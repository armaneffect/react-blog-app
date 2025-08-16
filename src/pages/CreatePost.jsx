import { useForm } from 'react-hook-form';
import useAxios from '../hook/useAxios';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie'; // ✅ Correct import
import { useNavigate } from 'react-router-dom';
import CreatePostForm from './CreatePostForm';
import useUser from '../hook/useUser';
const PlusIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
  </svg>
);


const CreatePost = () => {
    const axios = useAxios();
    const navigate = useNavigate();

    const {user} = useUser();

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm();

    const onSubmit = async (data) => {
        const formData = new FormData();

        formData.append('title', data.title);
        formData.append('body', data.content);
        if (!data.image[0]) {
           toast.error('add image')
           return
        }
        if (data.image[0]) {
            formData.append('image', data.image[0]);
        }

        try {
            const token = Cookies.get('auth_token');
            const res = await axios.post('/createpost', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                    Authorization: `Bearer ${token}`,
                },
            });

            if (res.status === 200) {
                toast.success('Post created successfully!');
                reset();
              navigate('/')

            }



        } catch (error) {
            toast.error('Failed to create post');
            console.error(error);
        }
    };

    return (
           <div className="bg-gray-50 min-h-screen flex items-center justify-center p-4 font-sans">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-3xl">
        {/* Header */}
        <div className="flex items-center mb-8">
          <div className="bg-purple-100 text-purple-600 p-3 rounded-full mr-4">
            <PlusIcon className="w-6 h-6" />
          </div>
          <h1 className="text-3xl font-bold text-gray-800">Create New Post</h1>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          encType="multipart/form-data"
        >
          {/* Author / Email / Avatar */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            {/* Author */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Author
              </label>
              <input
                type="text"
                value={user?.name || ""}
                disabled
                className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed text-gray-500"
              />
            </div>

            {/* Email / Avatar */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  value={user?.email || ""}
                  disabled
                  className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg cursor-not-allowed text-gray-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Avatar
                </label>
                <div className="flex items-center space-x-3 h-full">
                  <img
                    src={user?.profile_url || 'https://placehold.co/40x40/a7f3d0/34d399?text=A'}
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://placehold.co/40x40/cccccc/ffffff?text=U";
                    }}
                  />
                  <span className="text-xs text-gray-500">
                    (Your profile image)
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Post Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              placeholder="Enter a descriptive title"
              {...register("title", { required: "Title is required" })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
            {errors.title && (
              <p className="text-red-500 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Content */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Post Content <span className="text-red-500">*</span>
            </label>
            <textarea
              rows="6"
              placeholder="Write your post content here..."
              {...register("content", { required: "Content is required" })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            ></textarea>
            {errors.content && (
              <p className="text-red-500 text-sm mt-1">
                {errors.content.message}
              </p>
            )}
          </div>

          {/* Image */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image <span className="text-red-500">*</span>
            </label>
            <input
              type="file"
              accept="image/*"
              {...register("image", { required: "Image is required" })}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            />
            {errors.image && (
              <p className="text-red-500 text-sm mt-1">
                {errors.image.message}
              </p>
            )}
          </div>

          {/* Tags */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Tags <span className="text-red-500">*</span>
            </label>
            <select
              {...register("tags", { required: "Please select a tag" })}
              className="w-full p-3 border border-gray-300 rounded-lg bg-white focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition"
            >
              <option value="">Select tags (up to 3)</option>
              <option value="tech">Technology</option>
              <option value="design">Design</option>
              <option value="react">React</option>
              <option value="tailwind">Tailwind CSS</option>
              <option value="development">Development</option>
            </select>
            {errors.tags && (
              <p className="text-red-500 text-sm mt-1">
                {errors.tags.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 px-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white font-bold text-lg rounded-lg shadow-md hover:from-purple-600 hover:to-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-all duration-300"
            >
              {isSubmitting ? "Submitting..." : "Publish Post"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
