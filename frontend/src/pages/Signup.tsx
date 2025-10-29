import { Input } from "../components/Input";
import { Button } from "../components/UI/Button";
import React, { useRef } from "react";
import axios from 'axios';
import { BACKEND_URL } from "../config";
export function Signup() {

    const usernameRef = useRef<HTMLInputElement>();
    const passwordRef = useRef<HTMLInputElement>();

    async function signup() {
        const username = usernameRef.current?.value;
        const password = passwordRef.current?.value;
        await axios.post(BACKEND_URL + "/api/v1/signup", {
            username,
            password

        })
        alert("You have signed up!")
        window.location.href = "/signin";

    }

    return <div className="bg-grey-200 h-screen w-min-42 flex justify-center items-center" >
        <div className="bg-white rounded-xl border min-w-48 p-8" >

            <Input reference={usernameRef} placeholder="Email" />
            <Input reference={passwordRef} placeholder="Password" />
            <div className=" flex justify-center items-center pt-4 ">
                <Button onClick={signup} variant="primary" text="sigin up " fullWidth={true} />
            </div>
        </div>
    </div>
}