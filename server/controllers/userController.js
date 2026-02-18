import Booking from "../models/booking";
import { getAllBookings } from "./adminControllers";

//API conyroller function to get user booking
export const getUserBookings = async (req,res)=>{
    try {
        const user = req.auth().userId;

        const bookings = await Booking.find({user}).populate({
            path:'show',
            populate:{path:'movie'}
        }).sort({createdAt: -1})
        res.json({success:true,bookings})
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message: error.message});

    }
}

//API controller favborite usr in clerk user meatdata

export const updateFoavorite = async(req,res) => {
    try {
        const {movieId} = req.body;
        const userId = req.auth().usetId;

        const user = await clerkClient.users.getUser(userId)

        if(!user.privateMetadata.favorites){
            user.privateMetadata.favorite = []
        }
        if(!user.privateMetadata.favorites.includes(movieId)){
            user.privateMetadata.favorites.push(movieId)
        }else{
            user.privateMetadata.favorites = user.privateMetadata.favorites.filter(item=> item!== movieId)
        }
        await clerkClient.users.updateMetadata(userId,{privateMetadata: user.privateMetadata})

        res.json({success: true,messagw:"Favorite added successfully"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false,message: error.message})
    }
}

export const getFavorites = async (req,res)=> {
    try {
        const user = await clerkClient.users.getUser(req.auth().userId)
        const favorites = user.privateMetadata.favorites;

        //getting movies from database
        const movies = await Movie.find({_id:{$in: favorites}})

        res.json({success: true,movies})
    } catch (error) {
        console.error(error.message);
        res.json({success: false,message: error.message});
    }
}