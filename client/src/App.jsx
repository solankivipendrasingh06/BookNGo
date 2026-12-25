import { Route, Routes, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/navbar';
import Footer from './components/footer';
import Home from './pages/home';
import Movies from './pages/movies';
import MovieDetails from './pages/movieDetails';
import SeatLayout from './pages/seatLayout';
import MyBookings from './pages/myBookings';
import Favorite from './pages/favorite';
import AuthPage from './pages/AuthPage';
import AdminLayout from './pages/admin/Layout';
import Dashboard from './pages/admin/Dashboard';
import AddShows from './pages/admin/AddShows';
import ListShows from './pages/admin/ListShows';
import ListBookings from './pages/admin/ListBookings';

const App = () => {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith('/admin');
  return (
    <>
      <Toaster position='top-right' />
      {!isAdmin && <Navbar />}
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movies' element={<Movies />} />
        <Route path='/movies/:id' element={<MovieDetails />} />
        <Route path='/movies/:id/:date' element={<SeatLayout />} />
        <Route path='/theaters' element={<Movies />} />
        <Route path='/releases' element={<Movies />} />
        <Route path='/my-booking' element={<MyBookings />} />
        <Route path='/favorite' element={<Favorite />} />
        <Route path='/login' element={<AuthPage />} />
        <Route path='/register' element={<AuthPage />} />
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='add-shows' element={<AddShows />} />
          <Route path='list-shows' element={<ListShows />} />
          <Route path='list-bookings' element={<ListBookings />} />
        </Route>
      </Routes>
      {!isAdmin && <Footer />}
    </>
  );
};

export default App;
