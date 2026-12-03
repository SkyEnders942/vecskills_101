import { cn } from "cn"

export const Container = ({ children, className }) => {
    return (
        <main className={cn("container flex mx-auto justify-center mt-5 md:mt-10 p-2 font-thai ", className)}>
            {children}
        </main>
    )
}