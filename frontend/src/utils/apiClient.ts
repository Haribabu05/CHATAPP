import axios from "axios"

const apiClient = axios.create({
    //creating an API URL
    baseURL : import.meta.env.VITE_API_URL || "http://localhost:4000/api",
    withCredentials : true,

})

export default apiClient

//grouping all the api calls into the single service file
//this method is called api service pattern