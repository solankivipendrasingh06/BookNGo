import React, { useEffect, useState } from 'react';
import { dummyBookingData } from '../assets/assets';
import { DateFormat } from '../lib/DateFormat';
import timeFormat from '../lib/timeFormat';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';

const MyBookings = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState(dummyBookingData);
  useEffect(() => {
    if (user) api.get('/api/user/bookings').then(({ data }) => setBookings(data.bookings)).catch(() => {});
  }, [user]);
  return (
  <main className='px-6 md:px-16 lg:px-36 pt-32 pb-20 min-h-screen'>
    <h1 className='text-2xl font-semibold mb-8'>My bookings</h1>
    <div className='space-y-5'>
      {bookings.map((booking, index) => (
        <article key={booking._id || index} className='flex flex-col md:flex-row gap-5 justify-between bg-primary/8 border border-primary/20 rounded-xl p-4 max-w-4xl'>
          <div className='flex flex-col sm:flex-row gap-4'>
            <img
              src={booking.show?.movie?.poster_path || booking.showId?.movieId?.posterPath}
              alt={booking.show?.movie?.title || booking.showId?.movieId?.title}
              className='w-full sm:w-44 h-28 object-cover rounded-lg'
            />
            <div>
              <p className='text-lg font-semibold'>{booking.show?.movie?.title || booking.showId?.movieId?.title}</p>
              <p className='text-gray-400 text-sm mt-1'>{timeFormat(booking.show?.movie?.runtime || booking.showId?.movieId?.runtime || 0)}</p>
              <p className='text-gray-400 text-sm mt-2'>{booking.show ? DateFormat(booking.show.showDateTime) : new Date(booking.showId?.showDateTime).toLocaleString()}</p>
            </div>
          </div>
          <div className='md:text-right'>
            <p className='text-2xl font-semibold'>${booking.amount}</p>
            {!booking.isPaid && <button className='bg-primary px-4 py-1.5 mt-3 text-sm rounded-full'>Pay now</button>}
            <p className='text-sm mt-3 text-gray-300'>Tickets: {booking.bookedSeats.length}</p>
            <p className='text-sm text-gray-400'>Seats: {booking.bookedSeats.join(', ')}</p>
          </div>
        </article>
      ))}
    </div>
  </main>
  );
};

export default MyBookings;
