import {useQuery} from "@tanstack/react-query"
import { authService } from "../services/authService"

//tanstack react query has an caching mechanism



export function useAuth() {
    return useQuery({
        queryKey : ['auth'],
        queryFn:authService.me,
        retry : false,
    })
}