import  {  useEffect, useState } from 'react';
import { MdMenu, MdClose, MdDashboard } from 'react-icons/md';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import useUser from '../hook/useUser';
import useAxios from '../hook/useAxios';
import Cookies from 'js-cookie';
import { toast } from 'react-toastify';
import profile from '../../src/assets/profile.png';
import { LogIn, LogOut, LogOutIcon } from 'lucide-react';

const BlogNavBar = () => {
  const [scrollDirection, setScrollDirection] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState('');

  const { user, isPending, refetch } = useUser();
  const axios = useAxios();
  const navigate = useNavigate();

  // Scroll behavior for hide/show navbar
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (Math.abs(currentScrollY - lastScrollY) > 5) {
        setScrollDirection(currentScrollY > lastScrollY ? 'down' : 'up');
        setLastScrollY(currentScrollY);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  // Logout handler
  const handleLogout = async () => {
    const token = Cookies.get('auth_token');
    try {
      const response = await axios.post('/signout', {}, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (response.data.status === 200) {
        Cookies.remove('auth_token');
        toast.success('Logged out successfully');
        refetch();
        navigate('/');
      }
    } catch (error) {
      toast.error('Logout failed');
      console.error('Logout error:', error);
    }
  };

  // Search submit handler
  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?search=${encodeURIComponent(search)}`);
      setSearch('');
    }
  };

  return (
    <header className={`fixed top-0 w-full z-50 transition-transform duration-300 
      ${scrollDirection === 'down' ? '-translate-y-full' : 'translate-y-0'} bg-white shadow`}>
      <nav className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">

        {/* Logo */}
        <div className="flex items-center space-x-2">
          <Link to="/deshbord" className="w-10 h-10 rounded-full overflow-hidden">
            <img src={user?.profile_url || profile} alt="Logo" className="w-full h-full object-cover" />
          </Link>
          <span className="text-2xl font-semibold hidden md:inline">
            Forum Nexus Hub</span>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch} className="hidden md:flex bg-gray-100 rounded-full overflow-hidden">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-1 outline-none bg-transparent text-sm"
            placeholder="Search posts..."
          />
          <button className="px-4 text-blue-600 font-medium">Search</button>
        </form>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center space-x-6 text-gray-700 font-medium">
          <li><NavLink to="/" className={({ isActive }) => isActive ? "text-blue-600 font-semibold" : ""}>Home</NavLink></li>
          <li><NavLink to="/create-blog" className="text-green-600">Create Blog</NavLink></li>
          <li><NavLink to="/bookmarks">Bookmarks</NavLink></li>
          <li><NavLink to="/mypost">My Posts</NavLink></li>


          <div className="flex gap-2">

            <div className="dropdown dropdown-end">
              <div tabIndex={0} role="button" className="btn btn-ghost btn-circle avatar">

                <Link className="w-10 h-10 rounded-full overflow-hidden">
                  <img
                    alt="Tailwind CSS Navbar component"
                    src={user?.profile_url || '/profile.png'} />
                </Link>
              </div>
              <ul
                tabIndex={0}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                <li>
                  <a className="justify-between  border-b border-gray-200 my-2">
                    {user?.name || ''}

                  </a>
                </li>

                {isPending ? (
                  <li><span className="loading loading-spinner text-blue-600"></span></li>
                ) : user ? (<>

                  <li><button className="px-4 py-2  text-gray-600 rounded-md"><MdDashboard className='text-2xl'></MdDashboard> Dashboard</button></li>
                  <li><button onClick={handleLogout} className="px-4 py-2  text-gray-600 rounded-md"><LogOutIcon></LogOutIcon> Logout</button></li>
                </>) : (
                  <li><NavLink to="/signin" className="px-4 py-2  text-gray-600 rounded-md"><LogIn></LogIn> Sign In</NavLink></li>
                )}
              </ul>
            </div>
          </div>
        </ul>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center space-x-3">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <MdClose className="text-3xl" /> : <MdMenu className="text-3xl" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div className={`md:hidden fixed top-0 right-0 w-64 h-full bg-white shadow-lg p-6 transition-transform duration-300 
        ${menuOpen ? "translate-x-0" : "translate-x-full"}`}>

        {/* Mobile Search */}
        <form onSubmit={handleSearch} className="mb-4 flex bg-gray-100 rounded-full overflow-hidden">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-1 outline-none bg-transparent text-sm flex-1"
            placeholder="Search posts..."
          />
          <button className="px-4 text-blue-600 font-medium">Go</button>
        </form>

        <NavLink to="/" onClick={() => setMenuOpen(false)} className="block py-2">Home</NavLink>
        <NavLink to="/create-blog" onClick={() => setMenuOpen(false)} className="block py-2 text-green-600">Create Blog</NavLink>
        <NavLink to="/bookmarks" onClick={() => setMenuOpen(false)} className="block py-2">Bookmarks</NavLink>
        <NavLink to="/mypost" onClick={() => setMenuOpen(false)} className="block py-2">My Posts</NavLink>

        {isPending ? (
          <span className="loading loading-spinner text-blue-600"></span>
        ) : user ? (
          <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="w-full mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">Logout</button>
        ) : (
          <NavLink to="/signin" onClick={() => setMenuOpen(false)} className="block mt-4 px-4 py-2 bg-blue-600 text-white rounded-md">Sign In</NavLink>
        )}

      </div>
    </header>
  );
};

export default BlogNavBar;
