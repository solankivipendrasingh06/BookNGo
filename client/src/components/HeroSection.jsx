import { CalendarIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React from 'react'
const HeroSection =  () => {
    const navigate = useNavigate();
    return (
        <div className='flex flex-col items-start justify-content gap-4 px-6 md:px-16 lg-px-36 bg-{url("/background.png")} bg-cover bg-center h-screen pt-32 pb-16'>
            <img src = {assets.marvewlLogo}  alt=" " className="max-h-11 lg:h-11 mt-20"/>
            <h1 className='text-5xl md:text-[70px] md-leading-18 font-semibold max-w-110'>Guardians <br/>of the Galaxy </h1>

            <div className='flex items-center gap-4 text-grey-300'>  
                <span> Action | Adventure | Sci-fi </span>
                <div className='flex items-center gap-1'>
                    <CalendarIcon  className='w-4.5 h-4.5'/> 2018
                </div>
                <div className='flex items-center gap-1'>
                    <ClockIcon  className='w-4.5 h-4.5'/> 2h 1m
                </div>               
            </div>
            <p className='max-w-md text-grey-300'>
                A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe.
            </p>
            <Button onClick={() => navigate('/movies')}> 
                Explore Movies
                <ArrowRight className='w-5 h-5'/>
            </Button>
        </div>
    )
}

export default HeroSection;