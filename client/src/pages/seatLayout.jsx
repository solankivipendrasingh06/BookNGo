import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowRightIcon, ClockIcon } from 'lucide-react';
import toast from 'react-hot-toast';
import { dummyDateTimeData, dummyShowsData } from '../assets/assets';
import isoTimeFormat from '../lib/isoTimeFormat';
import { assets } from '../assets/assets';
import Loading from '../components/Loading';
import api from '../lib/api';
import { useAuth } from '../context/AuthContext';

const SeatLayout = () => {
  const { id, date } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [serverShows, setServerShows] = useState([]);
  const [occupiedSeats, setOccupiedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [selectedTime, setSelectedTime] = useState(null);
  const movie = dummyShowsData.find((item) => item._id === id);
  const dateTime = dummyDateTimeData;
  const times = date && dateTime[date] ? dateTime[date] : Object.values(dateTime)[0] || [];

  useEffect(() => {
    api.get(`/api/shows/${id}`).then(({ data }) => {
      setServerShows(data.shows || []);
    }).catch(() => {});
  }, [id]);

  useEffect(() => {
    const show = serverShows.find((item) => {
      if (!date) return true;
      return new Date(item.showDateTime).toISOString().startsWith(date);
    });
    if (show) setOccupiedSeats(Array.from(Object.keys(show.occupiedSeats || {})));
  }, [serverShows, date]);

  const handleSeatClick = (seatId) => {
    if (!selectedTime) return toast('Please select a time first');
    if (occupiedSeats.includes(seatId)) return toast('This seat is already occupied');
    if (!selectedSeats.includes(seatId) && selectedSeats.length >= 5) return toast('You can only select 5 seats');
    setSelectedSeats((current) => current.includes(seatId) ? current.filter((seat) => seat !== seatId) : [...current, seatId]);
  };

  if (!movie) return <Loading />;
  return (
    <main className='min-h-screen flex flex-col md:flex-row px-6 md:px-16 lg:px-36 py-28 md:py-32 gap-10'>
      <aside className='w-full md:w-60 bg-primary/10 border border-primary/20 rounded-xl py-8 h-max md:sticky md:top-28'>
        <p className='text-lg font-semibold px-6'>Available timings</p>
        <div className='mt-5 space-y-1'>
          {times.map((item) => (
            <button
              key={item.time}
              onClick={() => setSelectedTime(item)}
              className={`flex items-center gap-2 px-6 py-2 w-full rounded-r-md cursor-pointer transition-all ${selectedTime?.time === item.time ? 'bg-primary text-white shadow-lg shadow-primary/20' : 'hover:bg-primary/20 hover:translate-x-1'}`}
            >
              <ClockIcon className='w-4 h-4' />
              <span className='text-sm'>{isoTimeFormat(item.time)}</span>
            </button>
          ))}
        </div>
      </aside>

      <section className='relative flex-1 flex flex-col items-center'>
        <h1 className='text-2xl font-semibold mb-4'>Select your seats</h1>
        <img src={assets.screenImage} alt='Screen' className='max-w-xl w-full' />
        <p className='text-gray-400 text-sm mb-6'>Screen side</p>
        <div className='flex flex-col items-center gap-4'>
          {[['A','B'], ['C','D'], ['E','F'], ['G','H'], ['I','J']].map((rowPair) => (
            <div key={rowPair.join('-')} className='grid grid-cols-2 gap-8 md:gap-12'>
              {rowPair.map((row) => (
                <div key={row} className='flex gap-2'>
                  {Array.from({ length: 9 }, (_, index) => {
                    const seatId = `${row}${index + 1}`;
                    return (
                      <button
                        key={seatId}
                        onClick={() => handleSeatClick(seatId)}
                        disabled={occupiedSeats.includes(seatId)}
                        className={`h-8 w-8 rounded border border-primary/60 text-xs cursor-pointer transition ${occupiedSeats.includes(seatId) ? 'bg-gray-700 border-gray-700 text-gray-500 cursor-not-allowed' : selectedSeats.includes(seatId) ? 'bg-primary text-white border-primary' : 'hover:border-primary'}`}
                      >
                        {seatId}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          ))}
        </div>
        {selectedSeats.length > 0 && (
          <p className='mt-8 text-sm text-gray-300'>
            Selected: <span className='text-white font-medium'>{selectedSeats.join(', ')}</span>
            {serverShows[0] && <span className='ml-4 text-primary'>Total ${serverShows[0].ticketPrice * selectedSeats.length}</span>}
          </p>
        )}
        <button
          onClick={async () => {
            if (!user) {
              toast.error('Please login to continue');
              navigate('/login');
              return;
            }
            const show = serverShows[0];
            if (!show) {
              toast.error('Show is not available yet');
              return;
            }
            try {
              await api.post('/api/bookings', { showId: show._id, seats: selectedSeats });
              toast.success('Booking confirmed');
              navigate('/my-booking');
            } catch (error) {
              toast.error(error.response?.data?.message || 'Unable to complete booking');
            }
          }}
          disabled={!selectedSeats.length}
          className='flex items-center gap-2 mt-12 px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-full font-medium cursor-pointer disabled:opacity-50'
        >
          Proceed to checkout
          <ArrowRightIcon className='h-4 w-4' />
        </button>
      </section>
    </main>
  );
};

export default SeatLayout;
