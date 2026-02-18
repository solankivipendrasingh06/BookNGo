import React from 'react'
import Navbar from './components/navbar'
import { Route,Routes, useLocation } from 'react-router-dom'
import Home from './pages/home'
import Movies from './pages/movies'
import MovieDetails from './pages/movieDetails'
import SeatLayout from './pages/seatLayout'
import MyBookings from './pages/myBookings'
import Favorite from './pages/favorite'
import { Toaster} from 'react-hot-toast'
import Footer from './components/footer'
import ListBookings from './pages/admin/ListBookings'
import ListShows from './pages/admin/ListShows'
import AddShows from './pages/admin/AddShows'
import  Dashboard  from './pages/admin/dashboard'

const App = () => {
  const isAdminRoute = useLocation().pathname.startsWith('/admin');
  return (
    <>
    <Toaster />
      {!isAdminRoute && <Navbar/>}
      <Routes>
        <Route path= '/' element={<Home/>} />
        <Route path= '/movies' element={<Movies/>} />
        <Route path= '/movies/:id' element={<MovieDetails/>} />
        <Route path= '/movies/:id/:date' element={<SeatLayout/>} />
        <Route path= '/my-booking' element={<MyBookings/>} />
        <Route path= '/favorite' element={<Favorite/>} />
        <Route path= '/admin/*' element={user ? <Layout/> : (
          return 
          <div>
            <SignIn falllbackRedirectUrl = '/admin'/>
          </div>
        )}>
            <Route index element={<Dashboard/>}/>
            <Route path='add-shows' element={<AddShows/>}/>
            <Route path='list-shows' element={<ListShows/>}/>
            <Route path='list-bookings' element={<ListBookings/>}/>
        </Route>
      </Routes>
      {!isAdminRoute && <Footer/>}
    </>
  )
}

export default App
