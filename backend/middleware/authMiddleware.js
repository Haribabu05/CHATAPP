import jwt from "jsonwebtoken"
import User from "../models/User.js"

//Middleware is the layer where the request goes before reaching to the controller 
//you can check the user if he is signed in
//you can attach the user to the request

const authMiddleware = async (req,res,next) => {
    try{
        //access the token
        const token = req.cookies.jwt;

        if(!token){
            return res.status(401).json({message: "Not authorized"})

        }

        const decoded = jwt.verify(token,process.env.JWT_SECRET)

        //payload set in the jwt token
        req.user = await User.findById(decoded.userId).select("-password")

        next();
    
    }
    catch (error){
        console.error(error);
        res.status(401).json({message : "Not authorised"})
    }
}

export default authMiddleware