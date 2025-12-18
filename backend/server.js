import dotenv from "dotenv"
dotenv.config();

import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import http from "http"

import {connectDB} from "./utils/db.js" 

import authRoutes from "./routes/authRoutes.js"

const app = express()

const httpServer = http.createServer(app);

import conversationRoutes from './routes/conversationRoutes.js'

app.use(cors({
    origin : process.env.CLIENT_ORIGIN,
    credentials : true,
}))
app.use(cookieParser())

//sending json to backend server
app.use(express.json())

//routes
app.use('/api/auth',authRoutes)
app.use('/api/conversations',conversationRoutes)

try{

    await connectDB();

    //bringing the port
    const PORT = process.env.PORT ||  4000;

    //callback function
    httpServer.listen(PORT,() =>{
        console.log(`Server running on port : ${PORT}`)
    })

}
catch(error){
    console.error("the server failed to start",error)
    process.exit(1);
}

