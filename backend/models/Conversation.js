//creating the converstion schema so that the users can exchange the messages
import mongoose from "mongoose"

const converstionSchema = new mongoose.Schema({
    //one to one conversation
    participants : [{
        type : mongoose.Schema.Types.ObjectId,
        ref: "User",
        required:true
    }],
    //keep track of the last message
    lastMessage:{
        type: mongoose.Schema.Types.ObjectId, // FIXED: Schmea → Schema
        ref:"Message"
    },


    //populating the last msg each time we load the conversation is quite expensive
    //so we gonna save the last msg
    //storing the last message as content and time msg sent as timestamp
    lastMessagePreview :{
        content : String,
        timestamp : Date
    },

    unreadCounts :{ // FIXED: unreadCount → unreadCounts (to match controller)
        type : Map,
        of: Number,
        default : {}
    }
     

},{timestamps:true})

//create the unique index for the participents column
//so that whenever we query the conversation it gonna be much faster
converstionSchema.index({"participants.0":1,"participants.1":1},{unique:true})

//using mongoose middleware to store the duplicates
converstionSchema.pre("save",function (next) {
    if(this.participants && this.participants.length === 2){
        this.participants = this.participants.map(p => p.toString()).sort();

    }

    //move to next middleware
    next();
})

export default mongoose.model("Conversation",converstionSchema)
