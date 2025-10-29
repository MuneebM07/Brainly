import { Logo } from "./icons/logo";
import { TwitterIcon } from "./icons/TwitterIcon";
import { YouTubeIcon } from "./icons/YotubeIcon";
import { SidebarItem } from "./SidebarItem";

export function Sidebar(){
    return <>

    <div className="bg-white h-screen w-72 fixed left-0 top-0 pl-4 " >
        <div className="flex text-2xl items-center  ">
           <div className="pr-4 text-purple-600 py-8">
            <Logo/> 
           </div>
                <strong>Brainly </strong>
            </div> 
        <div className="pt-4">
            <SidebarItem text="Twitter" icon= {<TwitterIcon/>} />
            <SidebarItem text="Youtube" icon= {<YouTubeIcon/>} />
        </div>

    </div>

    
    
    
    </>
}