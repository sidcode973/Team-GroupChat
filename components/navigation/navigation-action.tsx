"use client"

import { Plus } from "lucide-react";
import { ActionTooltip } from "@/components/action-tooltip";
import { useModal } from "@/hooks/use-modal-store";

const NavigationAction = () => {
    const { onOpen }  = useModal(); 
    return ( 
        <div>
            <ActionTooltip side="right" align="center" label="Add a server">
                <button className="group" onClick={() => onOpen("createServer")}>
                    <div
                        className="
                        flex mx-3 h-10 w-10
                        items-center justify-center
                        rounded-2xl
                        bg-background dark:bg-neutral-700
                        transition-all duration-300 ease-out
                        group-hover:rounded-xl
                        group-hover:bg-emerald-500
                        group-hover:shadow-lg
                        group-hover:shadow-emerald-500/40
                        group-hover:scale-110
                        overflow-hidden
                        "
                    >
                        <Plus
                        size={26}
                        className="
                        text-emerald-500
                        transition-all duration-300
                        group-hover:text-white
                        group-hover:rotate-90
                        "
                        />
                    </div>
                </button>

            </ActionTooltip>
        </div>
     );
}
 
export default NavigationAction;