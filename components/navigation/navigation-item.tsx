"use client" 

import Image from "next/image"
import { useParams , useRouter } from "next/navigation"

import { cn } from "@/lib/utils";
import { ActionTooltip } from "@/components/action-tooltip";

interface NavigationItemProps {
    id: string;
    imageUrl: string;
    name: string;
} ; 

export const NavigationItem = ({
    id,
    imageUrl , 
    name, 
}: NavigationItemProps) => {

    const params = useParams() ; 
    const router = useRouter() ;

    const onClick = () =>{
        router.push(`/servers/${id}`) ; 
    }

    return (
       
        <ActionTooltip
           side="right"
           align="center"
           label={name}
           >
           <button
            onClick={onClick}
            className="group relative flex items-center justify-center py-2 w-full"
            >
  {/* Left Active Indicator */}
           <div
             className={cn(
             "absolute left-0 rounded-r-full bg-primary transition-all duration-300 ease-in-out",
             params?.serverId === id
            ? "h-10 w-1 opacity-100"
            : "h-2 w-1 opacity-0 group-hover:opacity-100 group-hover:h-6"
            )}
        />

  {/* Icon Container */}
            <div
            className={cn(
                `relative h-10 w-10 
                rounded-2xl
                overflow-hidden
                bg-neutral-800
                transition-all duration-300 ease-in-out
                flex items-center justify-center
                group-hover:rounded-xl
                group-hover:scale-105`,
                params?.serverId === id &&
                "bg-primary/15 rounded-xl scale-105 shadow-md shadow-primary/30"
    )}
  >
    <Image
  fill
  src={imageUrl}
  alt="Channel"
  // This tells the browser the image will never be larger than 48px
  sizes="48px" 
  className="object-cover transition-transform duration-300 group-hover:scale-110"
/>
  </div>
</button>

</ActionTooltip>

    )
}