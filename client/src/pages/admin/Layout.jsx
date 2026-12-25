import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import AdminNavbar from '../../components/admin/AdminNavbar';
import AdminSideBar from '../../components/admin/AdminSideBar';

const Layout = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to='/login' replace />;
  if (user.role !== 'admin') return <Navigate to='/' replace />;
  return (
    <div className='min-h-screen'>
      <AdminNavbar />
      <div className='flex'>
        <AdminSideBar />
        <main className='flex-1 px-4 md:px-10 py-8 h-[calc(100vh-64px)] overflow-y-auto'><Outlet /></main>
      </div>
    </div>
  );
};

export default Layout;
