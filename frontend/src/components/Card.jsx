import { cn } from "cn"

export const Card = ({ children, className }) => {
    return (
        <div className={cn("px-5 py-6 border-neutral-400 border-2 shadow-md rounded-lg w-full", className)}>
            {children}
        </div>
    )
}