import express, { json } from 'express';
import 'dotenv/config';
import cors from 'cors'
import connectDB from './db/config.js';
import { clerkMiddleware } from '@clerk/express'
import { clerkWebhooks } from './controllers/clerkWebhooks.js';

const PORT = process.env.PORT || 3000;

const app = express()
app.use(cors());


//=======middleware ========
app.use(express.json());
app.use(clerkMiddleware())


//api to listen clear webhooks
app.use('/api/clerk', clerkWebhooks)

app.get('/', (req, res) => {
    res.send('API is working')
})


const start = async () => {
    try {
        await connectDB(`${process.env.MONGO_URL}/hotel-booking`)
        app.listen(PORT, () => {
            console.log(`app is listening on PORT ${PORT}`);
        });
    } catch (error) {
        console.log(error.message);
    }
}

start()