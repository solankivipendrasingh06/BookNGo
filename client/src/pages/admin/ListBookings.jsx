import { useEffect, useState } from 'react';
import api from '../../lib/api';
import Title from '../../components/admin/Title';

const ListBookings = () => {
  const [bookings, setBookings] = useState([]);
  useEffect(() => {
    api.get('/api/admin/bookings').then(({ data }) => setBookings(data.bookings || [])).catch(() => {});
  }, []);
  return (
    <div>
      <Title text1='List' text2='Bookings' />
      <div className='mt-6 overflow-x-auto rounded-xl border border-white/10'>
        <table className='w-full text-sm'>
          <thead className='bg-primary/20'><tr><th className='p-3 text-left'>User</th><th className='p-3 text-left'>Movie</th><th className='p-3 text-left'>Seats</th><th className='p-3 text-left'>Amount</th><th className='p-3 text-left'>Status</th></tr></thead>
          <tbody>{bookings.map((booking) => <tr key={booking._id} className='border-t border-white/10'><td className='p-3'>{booking.userId?.name}</td><td className='p-3'>{booking.showId?.movieId?.title}</td><td className='p-3'>{booking.seats.join(', ')}</td><td className='p-3'>${booking.totalAmount}</td><td className='p-3'>{booking.paymentStatus}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
};

export default ListBookings;
