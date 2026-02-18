import {Inngest} from "inngest"
import User from "../models/User";

//Create a client to send and receive events
export  const inngest = new Inngest({id:"movie-ticket-booking"});

//Inngest function to save user data to a datsabase
const syncUserCreation = inngest.createFunction(
    {id:'sync-user-from-clerk'},
    {event: 'clerk/user.created'},
    async(event)=>{
        const {id,first_name,last_name,email_addresses,image_url} = event.data
        const userData = {
            _id: id,
            email: email.addresses[0].email_address,
            name: first_name+ ' '+last_name,
            image: image_url
        }
        await User.create(userData)
    }
)

//Inngest function to create a database
const syncUserDeletion = inngest.createFunction(
    {id:'delete-user-with-clerk'},
    {event: 'clerk/user.deleted'},
    async(event)=>{
        const {id} = event.data
        await User.findByIdAndDelete(id)
    }
)

//Inngest function to update a database
const syncUserUpdation = inngest.createFunction(
    {id:'update-user-from-clerk'},
    {event: 'clerk/user.updated'},
    async(event)=>{
         async(event)=>{
        const {id,first_name,last_name,email_addresses,image_url} = event.data
        const userData = {
            _id: id,
            email: email.addresses[0].email_address,
            name: first_name+ ' '+last_name,
            image: image_url
        }
        await User.findByIdAndDelete(id,userData)
    }
    }
)

//create en  empty array where we'll export future Inngets functions
export const functions  = [syncUserCreation,syncUserDeletion];