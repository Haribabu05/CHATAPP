//creating the message schema

import mongoose, { mongo } from "mongoose"
//import Conversation from "../utils/Conversation.js"

const messageSchema = new mongoose.Schema({
    conversation : {
        type : mongoose.Schema.Types.ObjectId,
        ref: "Conversation",
        required : true,
        index : true
    },
    sender: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true,
        index :true,
    },
    content: {
        type : String,
        required: true,
        trim :true,
    },
    read:{
        type:Boolean,
        default:false,
        index:true
    }
},{timestamps:true})

//whenever we query the convo and want to get the latest ones faster
messageSchema.index({conversation:1,createdId:-1})

messageSchema.index({sender:1,createdId:-1})

messageSchema.post("save",async function (doc){
    try{
        const Conversation = mongoose.model("Conversation");

        const preview = {
            content : doc.content,
            timestamps: doc.createdAt,
        }

        await Conversation.findByIdAndUpdate(doc.conversation,{
            lastMessage: doc._id,
            lastMessagePreview: preview
        })
    }
    catch(error){
        console.error("Error updating conversation after message save",error)
    }
})

export default mongoose.model("Message",messageSchema)