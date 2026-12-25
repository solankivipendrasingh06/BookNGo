import { useEffect, useState } from 'react';
import api from '../../lib/api';
import Title from '../../components/admin/Title';

const ListShows = () => {
  const [shows, setShows] = useState([]);
  useEffect(() => {
    api.get('/api/shows').then(({ data }) => setShows(data.shows || [])).catch(() => {});
  }, []);
  return (
    <div>
      <Title text1='List' text2='Shows' />
      <div className='mt-6 overflow-x-auto rounded-xl border border-white/10'>
        <table className='w-full text-sm'>
          <thead className='bg-primary/20'><tr><th className='p-3 text-left'>Movie</th><th className='p-3 text-left'>Date & Time</th><th className='p-3 text-left'>Price</th><th className='p-3 text-left'>Occupied</th></tr></thead>
          <tbody>{shows.map((show) => <tr key={show._id} className='border-t border-white/10'><td className='p-3'>{show.movieId?.title}</td><td className='p-3'>{new Date(show.showDateTime).toLocaleString()}</td><td className='p-3'>${show.ticketPrice}</td><td className='p-3'>{Object.keys(show.occupiedSeats || {}).length}</td></tr>)}</tbody>
        </table>
      </div>
    </div>
  );
};

export default ListShows;
