import type { ReactElement } from "react";

type Variants = "primary" | "secondary"

interface ButtonProps {
  variant: Variants;
  size: "sm" | "md" | "lg";
  text: string;
  startIcon?: ReactElement;  // startIcon is optional 
  endIcon?: ReactElement;  // startIcon is optional 
  onClick?: () => void;
  loading?:boolean;
  fullWidth?: boolean;
}

const variantStyles = {
  "primary": "bg-[#6900e6] text-white",
  "secondary": "bg-[#e0e4ff] text-purple-[#dee1fd]"
}
const defaultStyle = " rounded-md p-3 font-normal flex m-px items-center cursor-pointer";
const sizeStyles = {
  "sm": "py-1 px-2",
  "md": "py-2 px-4",
  "lg": "py-3 px-6"
}


export const Button = (props: ButtonProps) => {
  return <button onClick={props.onClick} className={`${variantStyles[props.variant]}  
    ${defaultStyle} ${sizeStyles} ${props.loading? "opacity-45": ""} ` }>
    <div className="pr-2" >
      {props.startIcon}
    </div>
    {props.text}

  </button>

}