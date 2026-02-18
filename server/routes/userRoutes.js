import express from 'express';
import { getFavorites, updateFoavorite } from '../controllers/userController';

const userRouter = express.Router();

userRouter.get('/bookings',getUserBookings)
userRouter.post('/update-favorite',updateFavorite)
userRouter.post('/favorite',getFavorites)


export default userRouter;