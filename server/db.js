import mongoose from 'mongoose'
const connectDB = async() => {
    try{
        mongoose.connection.on('connected',()=> console.log('Database connected'));
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/bookngo')
    }catch(error){
        console.error(error.message);
        return false
    }
    return true
}

export default connectDB;