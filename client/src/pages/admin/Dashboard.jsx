import React, { useEffect, useState } from 'react';
import { ChartLineIcon, CircleDollarSignIcon, PlayCircleIcon, UserIcon } from 'lucide-react';
import api from '../../lib/api';
import Title from '../../components/admin/Title';

const Dashboard = () => {
  const [data, setData] = useState({ totalBookings: 0, totalRevenue: 0, activeShows: [], totalUsers: 0 });

  useEffect(() => {
    api.get('/api/admin/dashboard').then(({ data }) => setData(data.dashboard)).catch(() => {});
  }, []);

  const cards = [
    ['Total bookings', data.totalBookings, ChartLineIcon],
    ['Total revenue', `$${data.totalRevenue}`, CircleDollarSignIcon],
    ['Active shows', data.activeShows.length, PlayCircleIcon],
    ['Total users', data.totalUsers, UserIcon],
  ];
  return (
    <div>
      <Title text1='Admin' text2='Dashboard' />
      <div className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-6'>
        {cards.map(([title, value, icon]) => (
          <div key={title} className='flex items-center justify-between rounded-xl border border-primary/20 bg-primary/10 p-5'>
            <div><p className='text-sm text-gray-300'>{title}</p><p className='mt-2 text-2xl font-semibold'>{value}</p></div>
            {React.createElement(icon, { className: 'w-7 h-7 text-primary' })}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
