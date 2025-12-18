//store all the state including getters and setters here
import {create} from "zustand"
import {persist} from "zustand/middleware"

export type User = {
    id:string,
    fullName : string;
    username : string;
    connectCode : string;
    email : string;
}

interface AuthState{
    user: User | null,
    isAuthenticated : boolean;
    setUser : (user : User) => void;
    logout : () => void ;
}

export const useAuthStore = create<AuthState>()(
    persist(
        //takes two aruguments
        //1st setter
        //return an object
    (set) => ({
        user:null,
        isAuthenticated : false,
        setUser : (user) => set({user,isAuthenticated:true}),
        logout : () => set({user: null ,isAuthenticated: false})
    }), 
    {
        name : "auth-storage"
    }

)
)
export default useAuthStore