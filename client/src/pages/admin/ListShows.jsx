import React from 'react'
import { dummyBookingData, dummyShowsData } from '../../assets/assets';
import Loading from '../../components/Loading';
import { DateFormat } from '../../lib/DateFormat';

const ListShows = () => {

  const currency = import.meta.env.VITE_CURRENCY
  const [shows,setShows] = useState([]);
  const [loading,setLoading] = useState(true);

  const getAllShows = async () =>{
    try{
      setShows([{
        movie: dummyShowsData[0],
        showDataTime:"2025-06-30T02:30:00.0002",
        showPrice: 59,
        occupiedSeats: {
          A1:"user_1",
          B1:"user_2",
          C1:'user_3'
        }
      }]);
      setLoading(false);
    }catch(error){
      console.error(error);
    }
  }
  useEffect(() =>{
      getAllShows();
  },[])

  return !loading ? (
    <>

    <Title text1="List" text2="Shows" />
    <div className='max-w-4xl mt-6 overflow-x-auto'>
      <table className='w-full border-collapse rounded-md overflow-hidden text-nowrap'>
        <thead>
          <tr className='bg-primary/20 text-left text-white'>
            <th className='p-2 font-medium pl-5'>Movie Name</th>
            <th className='p-2 font-medium'>Show Time</th>
            <th className='p-2 font-medium'>Total Bookings</th>
            <th className='p-2 font-medium'>Earnings</th>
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
  ) : <Loading/>
}

export default ListShows
