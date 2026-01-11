"use client";

import { ReactNode, useActionState } from "react";
import {useRouter} from "next/navigation";
interface ButtonProps {
  children: ReactNode;
  className?: string;
  routerlink:string

}

export const Button = ({ children, className ,routerlink}: ButtonProps) => {
  const router = useRouter();

   const HandelClick =()=>{
     router.push(routerlink)
    
   }
  return (
    <button
      className={className}
      onClick={HandelClick}
    >
      {children}
    </button>
  );
};
