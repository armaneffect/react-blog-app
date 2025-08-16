import React from 'react';
import useUser from './hook/useUser';
import { Navigate } from 'react-router-dom';

const PrivateRoute2 = ({ children }) => {
 
  const { user, isPending } = useUser();

  if (isPending) {
    return <span className="loading loading-spinner text-info"></span>;
  }

  if (user) {
   return  <Navigate to="/" replace/> 
    // prevent rendering children while redirecting
  }

  return children;
};

export default PrivateRoute2;
