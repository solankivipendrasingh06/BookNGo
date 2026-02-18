import Booking from "../models/booking"

// Api t ockeck i s user is admoin
export const isAdmin = async=(req,res) => {
    res.json({success: true,isAdmin:true})
}

///getting the dashboard data
export const getDashboardData = async (req,res) => {
    try {
        const bookings= await Booking.find({isPaid:true});
        const activeShows = await Show.find({showDateTime:{$gte :new DataTransfer()}}).populate('movie')
        const totalUser = await User.countDocuments();

        const dashboarData = {
            totalBookinngs : bookings.length,
            totalRevenue : bookings.reduce((acc,booking)=>acc+booking.amount,0)
            activeShows,
            totalUser
        }
        res.json({succss:true,dashBoardData})
    } catch (error) {
        console.error(error);
        res.json({success:false,dashBoardData})
    }
}

//API to get shows
export const getAllShows = async (req,res) => {
    try {
        const shows = await Show.find({showDateTime:{$gte: new Date()}}).populate('movie').sort({showDateTime: 1})
        res.json({success:true,shows})
    } catch (error) {
        console.error(error);
        res.json({success: false,message:error.message})
    }
}

//Apt to get all bookings
export const getAllBookings = async(req,res) =>{
    try{
        const bookings = await Booking.find({}).populate('user').populate({
            path: 'shows',
            populate :{path:'movie'}    
        }).sort({createdAt:-1})
        res.json({success:true,bookings})
    }catch(error){
        console.error({success:false, message:error.message})
    }
}