import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import {clerkMiddleware} from '@clerk/express'
import {serve} from 'inngest/express';
import {inngest , functions} from '.inngest/index.js'
import showRouter from './routes/showRoutes';
import adminRouter from './routes/adminROutes';
import userRouter from './routes/userRoutes';

const app = express();
const port = 3000;

await connectDB()

// Middleware
app.use(express.json())
app.use(cors());
app.use(clerkMiddleware())

//API Route  
app.get('/',(req,res)=>res.send("serverv is Live"));
app.use('/api/inngest',serve({client: inngest , functions}))
app.use('/api/show',showRouter)
app.use('/api/booking',bookingRouter)
app.use('/api/admin',adminRouter)
app.use('/api/user',userRouter)




app.listen(port,() =>
console.log(`Server istening at ${port}`));