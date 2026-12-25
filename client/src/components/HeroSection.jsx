import { ArrowRight, CalendarIcon, ClockIcon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import React from 'react'
import { assets } from '../assets/assets'
import Button from './button'
const HeroSection =  () => {
    const navigate = useNavigate();
    return (
        <div
            className='relative flex flex-col items-start justify-center gap-4 px-6 md:px-16 lg:px-36 bg-cover bg-center h-screen pt-20'
            style={{ backgroundImage: 'linear-gradient(to right, rgba(9,9,11,.98) 0%, rgba(9,9,11,.72) 55%, rgba(9,9,11,.25) 100%), url("/backgroundImage.png")' }}
        >
            <img src={assets.marvelLogo} alt="Marvel" className="max-h-11 lg:h-11 mt-20"/>
            <h1 className='text-5xl md:text-[70px] leading-[1.05] font-semibold max-w-[620px]'>Guardians <br/>of the Galaxy</h1>

            <div className='flex items-center gap-4 text-gray-300'>  
                <span>Action | Adventure | Sci-Fi</span>
                <div className='flex items-center gap-1'>
                    <CalendarIcon className='w-5 h-5'/> 2018
                </div>
                <div className='flex items-center gap-1'>
                    <ClockIcon className='w-5 h-5'/> 2h 8m
                </div>               
            </div>
            <p className='max-w-xl text-gray-300 leading-7'>
                In a post-apocalyptic world where cities ride on wheels and consume each other to survive, two people meet in London and try to stop a conspiracy.
            </p>
            <Button onClick={() => navigate('/movies')}> 
                Explore Movies
                <ArrowRight className='w-5 h-5'/>
            </Button>
        </div>
    )
}

export default HeroSection;