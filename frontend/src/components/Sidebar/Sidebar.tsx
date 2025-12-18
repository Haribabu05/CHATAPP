import Header from "./Header"
import SearchBar from "./Searchbar"
import Conversations from "./Conversations"
import { Sidebar } from "lucide-react"
import Userprofile from "./UserProfile"

const ChatWindow : React.FC = () => {
    return <div className="min-h-screen bg-white border-r border-gray-200 flex flex-col justify-between">
        <Header />
        <SearchBar/>
        <Conversations/>
        <Sidebar/>
        <Userprofile/>
    </div>
}

export default ChatWindow