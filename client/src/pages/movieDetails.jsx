import React, { useState } from 'react'
import {useNavigate, useParams} from 'react-router-dom'
import toast from 'react-hot-toast'
import { dummyDateTimeData, dummyShowsData } from '../assets/assets'
import { Heart,StarIcon } from 'lucide-react'
import timeFormat from '../lib/timeFormat'
import DateSelect from '../components/DateSelect'
import MovieCard from '../components/MovieCard'
import BlurCircle from '../components/BlurCircle'
import { PlayCircleIcon } from 'lucide-react'
import Loading from '../components/Loading'
import api from '../lib/api'
import { useAuth } from '../context/AuthContext'
const MovieDetails = () => {

    const navigate = useNavigate()
    const { user } = useAuth()
    const [isFavorite, setIsFavorite] = useState(false)

    const {id} = useParams()
    const [show] = useState(() => {
        const movie = dummyShowsData.find((item) => item._id === id)
        return movie ? { movie, dateTime: dummyDateTimeData } : null
    })

    const handleWatchTrailer = () => {
        if (show?.movie?.trailerUrl) {
            window.open(show.movie.trailerUrl, '_blank', 'noopener,noreferrer')
        } else {
            toast('Trailer not available for this title')
        }
    }

    const handleToggleFavorite = async () => {
        if (!user) {
            toast.error('Please login to save favorites')
            navigate('/login')
            return
        }
        try {
            await api.post('/api/user/favorites', { movieId: id })
            setIsFavorite((prev) => !prev)
            toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites')
        } catch {
            toast.error('Unable to update favorites')
        }
    }

    return show?(
        <div className='px-6 md:px-16 lg:px-40 pt-30 md:pt-50'>
            <div className='flex flex-col md:flex-row gap-10 max-w-6xl mx-auto pt-8'>
            <img src={show.movie.poster_path} alt={show.movie.title} className="max-md:mx-auto rounded-xl h-[420px] w-[280px] object-cover"/>
            <div className="relative flex flex-col gap-3">
                <BlurCircle top="-100px" left="-100px"/>
                <p className='text-primary'>ENGLISH</p>
                <h1 className="text-4xl font-semibold max-w-96 text-balance">{show.movie.title}</h1>
                <div className="flex items-center gap-2 text-grey-300">
                    <StarIcon className="w-5 h-5 text-primary fill-primary"/>
                    {show.movie.vote_average.toFixed(1)}User Rating
                </div>

                <p className="text-grey-400 mt-2 text-sm leading-tight max-w-xl">{show.movie.overview}</p>

                <p>
                    {timeFormat(show.movie.runtime)} .{show.movie.genres.map(genre=>
                        genre.name).join(", ")} . {show.movie.release_date.split("-")[0]}
                </p>

                <div className='flex items-center flex-wrap gap-4 mt-6'>
                    <button onClick={handleWatchTrailer} className="flex items-center flex-wrap gap-2 px-7 py-3 text-sm bg-gray-800 hover:bg-gray-900 transition rounded-md font-medium cursor-pointer active:scale-95"> 
                        <PlayCircleIcon className="w-5 h-5 "/>
                        Watch Trailer
                    </button>
                    <a href="#dateSelect" className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer active:scale-95'>  Buy Tickets</a>
                    <button onClick={handleToggleFavorite} aria-label="Toggle favorite" className='bg-gray-700 hover:bg-gray-600 p-2.5 rounded-full transition cursor-pointer active:scale-95'>
                        <Heart className={`w-5 h-5 ${isFavorite ? 'fill-primary text-primary' : ''}`}/>
                    </button>
                </div>
                
            </div>
            </div>

            <p className='text-lg font-medium mt-20'>Your Favorite Cast</p>
            <div className='overflow-x-auto no-scrollbar mt-8 pb-4'>
                <div className='flex items-center gap-4 w-max px-4'>
                    {(show.movie.casts || []).slice(0,12).map((cast,index)=>(
                        <div key={index} className='flex flex-col items-center text-center'>
                            <img src={cast.profile_path} alt=" " className='rounded-full h-20 md:h-20 aspect-square object-cover'/>
                            <p className="font-medium text-xs mt-3">{cast.name}</p>
                         </div>
                    ))}
                </div>
            </div>

            <DateSelect dateTime={show.dateTime} id={id} />

            <p className = 'text-lg font-medium mt-20 mb-8'>You May Also Like</p>
            <div className='flex flex-wrap max-sm:justify-center gap-8'>
                {dummyShowsData.slice(0,4).map((movie,index) => (
                    <MovieCard key={index} movie={movie}/>
                ))}
            </div>

            <div className='flex justify-center mt-20'>
                <button onClick={() => {navigate('/movies'); scrollTo(0,0)}} className='px-10 py-3 text-sm bg-primary hover:bg-primary-dull transition rounded-md font-medium cursor-pointer'>
                    Show More</button>

            </div>

        </div>
    ): <Loading/>
}

export default MovieDetails;