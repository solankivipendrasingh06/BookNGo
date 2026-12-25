import React, { useState } from 'react'
import { dummyShowsData } from '../assets/assets';
import MovieCard from '../components/MovieCard';
import BlurCircle from '../components/BlurCircle';
const Favorite = () => {
    const [favorites] = useState(dummyShowsData);
    return favorites.length > 0 ? (
        <div className='relative pt-32 pb-20 px-6 md:px-16 lg:px-36 xl:px-44 min-h-[80vh]'>

            <BlurCircle top="150px" left="0px"/>
            <BlurCircle bottom="50px" right="50px"/>

            <h1 className='text-lg font-medium my-4'>Your Favorite Movies</h1>
            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-8'>
                {favorites.map((movie) => (
                    <MovieCard movie={movie} key={movie._id}/>
                ))}
            </div>
        </div>
    ) : (
        <div className='flex flex-col items-center justify-center h-screen'>
            <h1 className='text-3xl font-bold text-center'>
                No Movies Available
            </h1>
        </div>
    )
}

export default Favorite;