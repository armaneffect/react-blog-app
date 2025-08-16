import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import Home from './pages/Home';
import BlogDetail from './pages/BlogDetail';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
 
      <div className="flex flex-col min-h-screen">
       <div className='flex justify-center pb-10'>
         <Navbar />
       </div>
        <main className="flex-grow">
         <Outlet>

         </Outlet>
        </main>
        <Footer />
      </div>
  
  );
}

export default App;
