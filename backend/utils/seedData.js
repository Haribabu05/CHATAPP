import dotenv from 'dotenv'
dotenv.config()

import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

import User from '../models/User.js'
import FriendShip from '../models/FriendShip.js'
 import Conversation from '../models/Conversation.js'
import Message from "../models/Message.js"

import {connectDB} from '../utils/db.js'

//function to clean the data
//everytime i see the data i want a clean state for the database

async function resetDatabase(){
    try{
        await connectDB();
        await Message.deleteMany({});
        await Conversation.deleteMany({});
        await FriendShip.deleteMany();
        await User.deleteMany({});
        await mongoose.disconnect();

    }
    catch (error){
        console.error("Error resetting the database",error),
        await mongoose.disconnect();
    }
}

async function seed(){
    try{
        await resetDatabase();
        await connectDB();

         const userData = [
          {
            fullName :'John',
            username: 'john',
            email : 'test@test.com',
            connectCode : '111111',
        },

        {
            fullName :'bob',
            username: 'jkl',
            email : 'jack@test.com',
            connectCode : '133131',
        }
         ];

         //create users
         const users = [];
         const hashPassoword = await bcrypt.hash('password',10);

         for(const data of userData){
            data.password = hashPassoword;
            const user = await User.create(data);
            console.log('User created')
            users.push(user);
         }

         const [user1,user2] = users;

         //create friendships
         const friendship = await FriendShip.create({
            requester: user1._id,
            recipient: user2._id,
         })
         console.log(`Friendship created: ${friendship.id}`)

         //create conversation
         const conversation = await Conversation.create({
            participants: [user1._id,user2._id],
            lastMessagePreview: null,
            unreadCounts:{
                [user1._id]:0,
                [user2._id]:0,
            }
         })
         console.log(`Conversation Created ${Conversation.id}`)

         const message = await Message.create({
            sender: user1._id,
            content: 'Hey carl,welcome',
            conversation: conversation._id,
         });
         conversation.unreadCounts.set(user2._id.toString(),1);
         conversation.unreadCounts.set(user1._id.toString(),0);
         await conversation.save();

         console.log(`Message created ${message.id}`)
          
         await mongoose.disconnect();
         console.log("Disconnected from mongoDB")
        }

    catch(error){
        console.error("Error seeding database",error);
        await mongoose.disconnect();
    }

}
seed();