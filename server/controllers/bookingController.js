import Booking from "../models/booking";
import Show from "../models/Shows"

//Function to check availability of seleccted seats for a movie 
const checkSeatsAvailability = async(ShowId,selectedSeats) =>{
    try {
        const showData = await Show.findById(ShowId)
        if(!showData) return false;

        const occupiedSeats= showData.occupiedSeats;

        const isAnySeatTaken = selectedSeats.some(seat => occupiedSeats[seat]);

        return !isAnySeatTaken;
    } catch (error) {
        console.log(error.message);
        return false;
    }
}

export const createBooking = async (req,res)=>{
    try {
        const {userId} = req.auth();
        const {showId,selectedSeats} = req.body;
        const {origin} = req.headers;
        //chesk if the seat ia available not
        const  isAvailable = await checkSeatsAvailability(showId,selectedSeats)

        if(!isAvailable){
            return res.json({success:false,messsage:"Selected seats are not available"})
        }

        // Get the show details

        const showData = await Show.findById(showId).populate('movie');
        //Create a new Booking
        
        const booking = await Booking.create({
            user: userId,
            show: showId,
            amount : showData.showPrice * selectedSeats.length,
            bookedSeats: selectedSeats

        })
        selectedSeats.map((seat)=>{
            showData.occupiedSeatrs[seat] = userId;
        })
        showData.markModified('occupiedSeats');
        await showData.save();
        ///Stripe Gateway initialize
        res.json({success:true,message:'booked successfully'})
    } catch (error) {
            console.log(error.message);
            res.json({success:false,message:error.message})
    }
}
export const getOccupiedSeats = async(req,res)=>{
    try {
        const {showId} = req.params;
        const showData = await Show.findById(showId)

        const occupiedSeats = Object.keys(showData.occupiedSeats)
        res.json({success:true,occupiedSeats})
    } catch (error) {
        console.log(error.message);
        res.json({success:false,message:error.message})
    }
}