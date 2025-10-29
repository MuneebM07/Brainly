import type { ReactElement } from "react";

export function SidebarItem({text, icon }:{
    text: string;
    icon: ReactElement;
}){
    return <div className="flex text-grey-800 cursor-pointer hover:bg-slate-200 rounded transition-all duration-150 " >
        <div className="p-2 ">
            {icon}
        </div>
        <div className="p-2 text-red">
            {text}
        </div>



    </div>
}