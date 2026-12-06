import { cn } from "../utils/cn";

export function Button({ primary, link, children, className = "", ...rest }){
    return <button className={cn(
        "bg-orange-50 border border-orange-500 text-orange-500 rounded-lg py-2 px-3 text-sm",
        primary && "bg-orange-400 text-white",
        link && "border-none bg-transparent",
        className
    )} {...rest}>{children}</button>
}