import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './navbar';


const Layout = () => {
  useEffect(() => {

    return () => {
      
    };
  }, []);
  return (
    <div className='flex h-full w-full flex-col'>
      <Navbar />
      <div className='h-full overflow-x-hidden'>
        <Outlet />
      </div>
    </div>
  )
}

export default Layout
