import mongoose from 'mongoose'

const movieSchema = new mongoose.Schema(
    {
        _id: {type:String ,required:true},
        _title: {type:String ,required:true},
         _Overview: {type:String ,required:true},
        poster_path: {type:String ,required:true},
        poster_path:{type:String , required:true},
        release_Date: {type:String ,required:true},
        original_language:{type:String,reqiuired:true},
        tagline: {type:String},
        genres:{type:String,required:true},
        casts:{type:String,required:true},
        vote_average:{type:Number,required:true},
        runtime:{type:Number,required:true},

    },{timestamps:true}
)

const Movie = mongoose.model('Movie',movieSchema)

export default Movie;