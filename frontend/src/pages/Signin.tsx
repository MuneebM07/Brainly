import { Input } from "../components/Input";
import { Button } from "../components/UI/Button";
import React, { useRef } from "react";
import axios from 'axios';
import { BACKEND_URL } from "../config";
export function Signin() {

    const usernameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();

    async function signin() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        const Response = await axios.post(BACKEND_URL + "/api/v1/signin", {
            username,
            password

        })
        const jwt = Response.data.token;
        localStorage.setItem("token", jwt);

        // redirect to dashboard 
        window.location.href = "/dashboard";

        
    }

    return <div className="bg-grey-200 h-screen w-min-42 flex justify-center items-center" >
        <div className="bg-white rounded-xl border min-w-48 p-8" >
            <Input reference={usernameRef} placeholder="Email"/>
            <Input reference={passwordRef} placeholder="Password"/>
            <div className=" flex justify-center items-center pt-4 ">
                <Button onClick={signin} variant="primary" text="sign in" />
            </div>
        </div>
    </div>
}

