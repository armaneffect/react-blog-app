import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import Home from './pages/Home.jsx';
import BlogDetail from './pages/BlogDetail.jsx';
import Signup from './auth/Signup.jsx';
import CreatePost from './pages/CreatePost.jsx';
import Signin from './auth/Signin.jsx';
import PrivateRoute from './PrivateRoute.jsx';
import PrivateRoute2 from './PrivateRoute2.jsx';
import Mypost from './pages/Mypost.jsx';
import ProfilePage from './components/ProfilePage.jsx';
import EditeProfile from './auth/EditeProfile.jsx';
import Bookmarks from './pages/Bookmarks.jsx';

const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true, // Better than writing path: '/'
                element: <Home />
            },
            {
                path: '/blog/:id',
                element: <PrivateRoute><BlogDetail></BlogDetail></PrivateRoute>
            },
            {
                path: '/signup',
                element: <PrivateRoute2><Signup></Signup></PrivateRoute2>
            },
            {
                path: '/signin',
                element: <PrivateRoute2><Signin></Signin></PrivateRoute2>
            },
            {
                path: '/create-blog',
                element: <PrivateRoute> <CreatePost></CreatePost></PrivateRoute>
            },
            {
                path: '/mypost',
                element: <PrivateRoute> <Mypost></Mypost></PrivateRoute>
            },
            {
                path: '/deshbord',
                element: <PrivateRoute> <ProfilePage></ProfilePage></PrivateRoute>
            },
            {
                path: '/editProfile',
                element: <PrivateRoute> <EditeProfile></EditeProfile></PrivateRoute>
            },
            {
                path: '/bookmarks',
                element: <PrivateRoute> <Bookmarks></Bookmarks></PrivateRoute>
            },
        ]
    },

]);

export default router;
