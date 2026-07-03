import "dotenv/config";
import express from 'express';
import { createServer } from 'http';
// import { Server } from 'socket.io';
import mongoose from 'mongoose';
import cors from 'cors';
import {connectToSocket} from './controllers/socketManager.js';
import userRoutes from './routes/users.routes.js';
const app = express();
const server = createServer(app);



const io = connectToSocket(server);

app.set('port', process.env.PORT || 3000);
app.use(cors());
app.use(express.json('limit', '50kb'));
app.use(express.urlencoded({ extended: true , limit: '50kb'}));

app.use('/api/v1/users', userRoutes);

const dbUrl=process.env.MONGO_URI;
const start = async () => {
    app.set('mongo_user')
    const connectDb = await mongoose.connect(dbUrl);
    console.log('db connected by id', connectDb.connection.host);
    server.listen(app.get('port'), () => {
        console.log('listening on port 3000');
    })
}

start();