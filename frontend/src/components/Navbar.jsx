'use client'
import { LogOut, PcCase, User2 } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { AdminRole, IsSuccess, Role, TechnicianRole, UserRole } from "@/lib/utils";
import { Suspense, useEffect, useState } from "react";

export default function Navbar() {
    const router = useRouter()
    const pathname = usePathname()
    const [user, setUser] = useState(null)

    const handleLogout = async () => {
        try {
            const res = await API.post("/api/auth/logout")

            if (IsSuccess(res.status)) {
                toast.success(res.data?.message || "ออกจากระบบสำเร็จ")
                router.replace("/auth/login")
            }
        } catch (error) {
            console.error(error)
            toast.error(error.response?.data?.message || "เกิดข้อผิดพลาด")
        }
    }

    useEffect(() => {
        const onLoad = async () => {
            try {
                const res = await API.get('/api/auth/me')

                if (res.data?.data) {
                    const role = res.data.data.role
                    if (pathname === `/${UserRole}` && role !== UserRole) return router.replace(`/${role}`)
                    else if (pathname === `/${TechnicianRole}` && role !== TechnicianRole) return router.replace(`/${role}`)
                    else if (pathname === `/${AdminRole}` && role !== AdminRole) return router.replace(`/${role}`)

                    setUser(res.data.data)
                } else {
                    toast.error("กรุณาเข้าสู่ระบบ")
                    router.replace("/auth/login")
                }
            } catch (error) {
                toast.error(error.response?.data?.message || "กรุณาเข้าสู่ระบบ")
                router.replace("/auth/login")
            }
        }

        onLoad()
    }, [])

    return (
        <Suspense>
            <nav className="bg-red-200 px-4 py-2.5 flex items-center justify-between">
                <div className="flex items-center gap-1">
                    <PcCase />
                    <h1>ระบบ Smart IT</h1>
                </div>

                <div className="flex items-center gap-3">

                    <div className="flex items-center gap-1">
                        <div className="p-2 bg-gray-100 rounded-full overflow-hidden">
                            <User2 className="text-gray-600" />
                        </div>
                        <div className="-space-y-1">
                            <p className="text-[14px] font-semibold ">{user?.fullname}</p>
                            <p className="text-[12px] font-semibold text-gray-700">{user?.role && Role(user.role)}</p>
                        </div>

                    </div>


                    <Button onClick={handleLogout} variant={"outline"} className="text-red-600 font-semibold " >
                        <LogOut size={20} /> <span className="sm:block hidden">ออกจากระบบ</span>
                    </Button>
                </div>
            </nav>
        </Suspense>
    )
}