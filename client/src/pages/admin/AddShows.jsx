import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../../lib/api';
import Title from '../../components/admin/Title';

const AddShows = () => {
  const [movies, setMovies] = useState([]);
  const [form, setForm] = useState({ movieId: '', showDateTime: '', ticketPrice: '' });

  useEffect(() => {
    api.get('/api/shows').then(({ data }) => setMovies(data.movies || [])).catch(() => {});
  }, []);

  const submit = async () => {
    try {
      await api.post('/api/admin/shows', form);
      toast.success('Show added');
      setForm({ movieId: '', showDateTime: '', ticketPrice: '' });
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to add show');
    }
  };

  return (
    <div>
      <Title text1='Add' text2='New Show' />
      <form onSubmit={(event) => { event.preventDefault(); submit(); }} className='mt-8 max-w-xl space-y-5 rounded-xl border border-white/10 p-6'>
        <select required value={form.movieId} onChange={(e) => setForm({ ...form, movieId: e.target.value })} className='w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3'>
          <option value=''>Select movie</option>
          {movies.map((movie) => <option key={movie._id} value={movie._id}>{movie.title}</option>)}
        </select>
        <input required type='datetime-local' value={form.showDateTime} onChange={(e) => setForm({ ...form, showDateTime: e.target.value })} className='w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3' />
        <input required type='number' min='1' value={form.ticketPrice} onChange={(e) => setForm({ ...form, ticketPrice: e.target.value })} placeholder='Ticket price' className='w-full rounded-lg border border-white/10 bg-[#111] px-4 py-3' />
        <button className='rounded-lg bg-primary px-6 py-3 font-medium'>Add Show</button>
      </form>
    </div>
  );
};

export default AddShows;
