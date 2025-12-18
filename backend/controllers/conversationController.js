import { FiRewind } from "react-icons/fi";
import Conversation from "../models/Conversation.js";
import FriendShip from "../models/FriendShip.js";
import User from "../models/User.js"
class ConversationController{
    static async checkConnection(req,res){
       try{
        const userId = req.user._id;
        const {connectCode } = req.query;
        const friend = await User.findOne({connectCode})

        if(!friend || friend._id.toString() === userId.toString()){
            return  res.status(400).json({message:"Invalid connect ID"})
        }
        
        const existingFriendship = await FriendShip.findOne({
            $or:[
                {requester: userId,recipient : friend._id},
                {requester: friend_id,recipent: friend_id},
            ],
        })
        if(existingFriendship){
            return res.status(400).json({message:"Friendship already exists"})
        }

        res.json({

        })

     }catch (error){
        console.error("Error checking connect code",error)
        res.status(500).json({message:'Internal server error'})
       }
    }

    static async getConversations(req,res){
        try{
            const userId = req.user._id;

            //get friendships for this user
            const friendships = await FriendShip.find({
                for: [
                    {requester: userId},
                    {recipent:userId},
                ]
            }).populate([
                {path: 'requester',select : 'id fullname username connectCode'},
                {path: 'recipient',select : 'id fullname username connectCode'},
            ]).lean()

            if(!friendships.length){
                return res.json({data: []});

            }

            //extract friend ids
            const friendIds = friendships.map((friend) =>
                friend.requester._id.toString() === userId.toString() ?
                   friend.recipient._id.toString() : friend.requester._id.toString()
            )
                //get conversations
            const conversations = await Conversation.find({
                
                //get all the conversations of the signed in user with others
                participants : {
                    $all : [userId],
                    $in : friendIds,
                    $size : 2,

                }
            })

            //create conversations map
            const conversationsMap = new Map();
            conversations.forEach((conversations) => {
                const friendId = Conversation.participants.find(p =>  p.toString() !== userId.toString());
                conversationsMap.set(friendId._id.toString(),conversation);

            })

            //create conversations response data
            const conversationData = await Promise.all([
               //the map will return the array
                ...friendships.map(async (friendship) => {
                    const isRequester = friendship.requester._id.toString() === userId.toString();
                    const friend = isRequester ?friendship.recipent : friendship.requester
                    
                    const conversation = conversationsMap.get(friend._id.toString())

                    return {
                        conversationId : conversation.id,
                        lastMessage : conversation.lastMessagePreview || null,
                        unreadCounts : {
                            [friendship.requester._id.toString()]: conversation.unreadCounts.get(friendship.requester._id.toString()) || 0,
                            [friendship.recipent._id.toString()]: conversation.unreadCounts.get(friendship.recipent._id.toString()) || 0,
                        },
                        friend:{
                            id : friend._id.toString(),
                            username:friend.username,
                            fullName: friend.fullName,
                            connectCode:friend.connectCode,
                            online: false // todo : use redis service to get user online status
                        }
                    }
                })
            ])
            res.json({data: conversationData});
        }catch(error){
            console.error("Error fetching conversations",error);
            res.status(500).json({message:"Internal server error"})
        }
    }
}

export default ConversationController;