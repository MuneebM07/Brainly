import axios from "axios";
import { useEffect, useState } from "react";
import { BACKEND_URL } from "../config";

export function useContent(){
    const [contents, setContents] = useState([]);

    function refresh(){
        const token = localStorage.getItem("token");
        console.log("Token:", token);
        console.log("Fetching from:", `${BACKEND_URL}/api/v1/content`);
        
        axios.get(`${BACKEND_URL}/api/v1/content`, {
            headers: {
                "Authorization": token
            }
        })
        .then((response)=>{
            console.log("Response:", response.data);
            setContents(response.data.content)
        })
        .catch((error)=>{
            console.error("Error fetching content:", error);
            console.error("Error response:", error.response?.data);
        })
    }
    useEffect(()=>{
        refresh()
        let interval = setInterval(()=>{
            refresh()
        }, 10 * 1000)

        return ()=>{
            clearInterval(interval);
        }
    },[])
    return {contents, refresh}
}