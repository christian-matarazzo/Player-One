import axios from "axios";

const apiKey = axios.create({
    baseURL: "https://api.rawg.io/api",
    params: {
        key: import.meta.env.VITE_RAWG_API_KEY
    }   
})

export default apiKey


/* Create an API instance with the base URL and default parameters */