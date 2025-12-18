import mongoose from "mongoose";

export const connectDB = async () => {
    const uri = process.env.MONGO_URI
    if (!uri) throw new Error("FOUND_URI is not set");

    try{
        await mongoose.connect(uri,{dbName:'chatty'})
        console.log("MongoDB connected")
    } catch (error){
        console.error("MongoDB Connection error",error)
        process.exit(1);
    }
}