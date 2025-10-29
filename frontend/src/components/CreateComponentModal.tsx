
import { useRef, useState } from "react";
import { CrossIcon } from "./icons/CrossIcon";
import { Button } from "./UI/Button";
import { Input } from "./Input";
import axios from "axios";
import { BACKEND_URL } from "../config";

enum ContentType{
    Youtube = "youtube", 
    Twitter  = "twitter"
}

export function CreateComponentModal({ open, onClose }) {
    const titleRef = useRef<HTMLInputElement>();
    const linkRef = useRef<HTMLInputElement>();
    const [type, setType] = useState(ContentType.Youtube);
    

    async function addContent(){
        const title = titleRef.current?.value;
        const link = linkRef.current?.value; 
        
        await axios.post(`${BACKEND_URL}/api/v1/content`,{
            link, 
            title, 
            type
        },{
            headers:{
                "Authorization": localStorage.getItem("token")
            }
        })
        
        onClose();
        window.location.reload(); // Refresh the page to show new content
    }


    return <div>
        {open && <div> 
             <div className="w-screen h-screen bg-slate-500 fixed top-0 left-0 opacity-60 flex justify-center" >

             </div>
            <div className="w-screen h-screen bg-slate-400 fixed top-0 left-0 flex justify-center" >
            
                <div className="flex flex-col justify-center">
                    <span className="bg-white opacity-100 p-4 rounded">
                        <div className="flex justify-end">
                            <div onClick={onClose} className="cursor-pointer">
                                <CrossIcon />
                            </div>
                        </div>
                            <Input reference={titleRef} placeholder="Title" />
                            <Input reference={linkRef} placeholder="Link" />

                             <h1> <strong>Type</strong> </h1>
                             <div className="flex p-1 gap-1">
                                <Button text="Youtube" size="md" variant= {type === ContentType.Youtube? "primary": "secondary"} onClick={()=>{
                                    setType(ContentType.Youtube)
                                }} />
                                <Button text="Twitter" size="md" variant={type === ContentType.Twitter? "primary": "secondary"} onClick={()=>{
                                    setType(ContentType.Twitter)
                                }} />
                             </div>
                        <div className="flex justify-center">
                            <Button variant="primary" size="md" text="Submit" onClick={addContent} />
                        </div>
                    </span>
                </div>
            </div>

        </div>}
    </div>
}





