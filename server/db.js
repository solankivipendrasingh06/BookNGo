import mongoose, { mongo } from 'mongoose'
const connectDB = async() => {
    try{
        mongoose.connection.on('Connected',()=> 
        console.log('databse Connected')
    );
        await mongoose.connect(`${process.env.MONGODB_URI}/quickshow`)
    }catch(error){
        console.log(error.messsage);
    }
}

export default connectDB;