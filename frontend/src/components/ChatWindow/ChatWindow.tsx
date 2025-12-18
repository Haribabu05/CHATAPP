import ChatPlaceHolder from "./ChatPlaceholder"

const ChatWindow : React.FC = () =>{
    return <div className="min-h-screen max-h-screen w-full bg-white flex flex-col justify-between">
        <ChatPlaceHolder />
    </div>
}

export default ChatWindow