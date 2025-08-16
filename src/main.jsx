import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import router from './Router.jsx'; // ✅ now lowercase
import { RouterProvider } from 'react-router-dom';

import {
  QueryClient,
  QueryClientProvider,
 
} from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify';

const queryClient = new QueryClient();

createRoot(document.getElementById('root')).render(
  <StrictMode>
     <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} autoClose={2000} />
    </QueryClientProvider>
        <ToastContainer position="top-center" />
  </StrictMode>
);
