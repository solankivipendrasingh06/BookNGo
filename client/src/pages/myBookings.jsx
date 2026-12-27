import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { dummyBookingData } from '../assets/assets';
import { DateFormat } from '../lib/DateFormat';
import timeFormat from '../lib/timeFormat';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';
import Loading from '../components/Loading';

const MyBookings = () => {
  const { user, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (authLoading) return;
    if (!user) {
      setBookings(dummyBookingData);
      setLoading(false);
      return;
    }
    api.get('/api/user/bookings')
      .then(({ data }) => setBookings(data.bookings || []))
      .catch(() => toast.error('Failed to load bookings'))
      .finally(() => setLoading(false));
  }, [user, authLoading]);

  const handleCancel = async (bookingId) => {
    setCancellingId(bookingId);
    try {
      const { data } = await api.patch(`/api/bookings/${bookingId}/cancel`);
      setBookings((prev) => prev.map((b) => (b._id === bookingId ? { ...b, paymentStatus: data.booking.paymentStatus } : b)));
      toast.success('Booking cancelled and seats released');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to cancel booking');
    } finally {
      setCancellingId(null);
    }
  };

  if (loading) return <Loading />;

  return (
    <main className='px-6 md:px-16 lg:px-36 pt-32 pb-20 min-h-screen'>
      <h1 className='text-2xl font-semibold mb-8'>My bookings</h1>
      {bookings.length === 0 ? (
        <div className='rounded-xl border border-white/10 bg-white/[0.03] p-10 text-center max-w-2xl'>
          <p className='text-gray-300 text-lg'>You have no bookings yet.</p>
          <p className='text-gray-500 text-sm mt-2'>Pick a movie and reserve your seats to see them here.</p>
        </div>
      ) : (
        <div className='space-y-5'>
          {bookings.map((booking, index) => {
            const seats = booking.seats || booking.bookedSeats || [];
            const amount = booking.totalAmount ?? booking.amount ?? 0;
            const status = booking.paymentStatus || (booking.isPaid ? 'paid' : 'pending');
            const movie = booking.show?.movie || booking.showId?.movieId;
            const showDate = booking.show?.showDateTime || booking.showId?.showDateTime;

            return (
              <article key={booking._id || index} className='flex flex-col md:flex-row gap-5 justify-between bg-primary/8 border border-primary/20 hover:border-primary/40 transition rounded-xl p-4 max-w-4xl'>
                <div className='flex flex-col sm:flex-row gap-4'>
                  <img
                    src={movie?.poster_path || movie?.posterPath}
                    alt={movie?.title || 'Movie poster'}
                    className='w-full sm:w-44 h-28 object-cover rounded-lg'
                  />
                  <div>
                    <p className='text-lg font-semibold'>{movie?.title || 'Movie'}</p>
                    <p className='text-gray-400 text-sm mt-1'>{timeFormat(movie?.runtime || 0)}</p>
                    <p className='text-gray-400 text-sm mt-2'>
                      {showDate ? (booking.show ? DateFormat(showDate) : new Date(showDate).toLocaleString()) : ''}
                    </p>
                    <span className={`inline-block mt-2 text-xs px-2.5 py-0.5 rounded-full capitalize ${
                      status === 'paid' ? 'bg-emerald-500/20 text-emerald-300' :
                      status === 'cancelled' ? 'bg-red-500/20 text-red-300' :
                      'bg-amber-500/20 text-amber-300'
                    }`}>
                      {status}
                    </span>
                  </div>
                </div>
                <div className='md:text-right flex flex-col justify-between'>
                  <div>
                    <p className='text-2xl font-semibold'>₹{amount}</p>
                    <p className='text-sm mt-2 text-gray-300'>Tickets: {seats.length}</p>
                    <p className='text-sm text-gray-400'>Seats: {seats.join(', ')}</p>
                  </div>
                  {user && status !== 'cancelled' && booking._id && (
                    <button
                      onClick={() => handleCancel(booking._id)}
                      disabled={cancellingId === booking._id}
                      className='mt-3 px-4 py-1.5 text-xs rounded-full border border-red-500/40 text-red-300 hover:bg-red-500/20 transition cursor-pointer disabled:opacity-50'
                    >
                      {cancellingId === booking._id ? 'Cancelling...' : 'Cancel Booking'}
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </main>
  );
};

export default MyBookings;
