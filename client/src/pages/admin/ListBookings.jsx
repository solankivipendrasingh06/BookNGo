import React, { useEffect } from 'react'
import { dummyBookingData } from '../../assets/assets';
import { DateFormat } from '../../lib/DateFormat';

const ListBookings = () => {
  const currency = import.meta.env.VITE_CURRENCY
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const getAllBookings = async () => {
    setBookings(dummyBookingData)
    setIsLoading(false);
  };

  useEffect(() => {
    getAllBookings();
  }, []);

  return !isLoading(
    <>
      <Title text1='List' text2='Bookings' />
      <div className='max-w-4xl mt-6 overl=floe=w-x-auto'>
        <table className='m w-full border-collapse rounded-md overflow-hidden text-nowrap'>
          <thead>
            <tr className='bg-primary/20 text-left text-white'>
              <th className='p-2 font-medium pl-5'>User Name</th>
              <th className='p-2 font-medium'>Movie Name</th>
              <th className='p-2 font-medium'>User Name</th>
              <th className='p-2 font-medium'>Show Time</th>
              <th className='p-2 font-medium'>Amount</th>
            </tr>
          </thead>

          <tbody className='text-sm font-light'>
                      {shows.map((shows,index)=>(
                        <tr>
                          <td className='p-2 min-w-45 pl-5'>{shows.movie.title}</td>
                          <td className='p-2'>{shows.movie.title}</td>
                          <td className='p-2'>{DateFormat(shows.showdateTime)}</td>
                          <td className='p-2'>{Object.keys(shows.occupiedSeats).length}</td>
                          <td className='p-2'>{currency}{Object>keys(show.occupiedSeats).length * show.showPrice}</td>
                        </tr>
                      ))}
                  </tbody>

        </table>
      </div>
    </>
  ):<Loading/>
}

export default ListBookings
