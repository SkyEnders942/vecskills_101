'use client'
import { PcCase } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";
import { usePathname, useRouter } from "next/navigation";
import { API } from "@/lib/api";
import { AdminRole, IsSuccess, TechnicianRole, UserRole } from "@/lib/utils";
import { useEffect } from "react";

export default function Navbar() {
    const router = useRouter()
    const pathname = usePathname()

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
        <nav className="bg-red-200 px-4 py-2.5 flex items-center justify-between">
            <div className="flex items-center gap-1">
                <PcCase />
                <h1>ระบบ Smart IT</h1>
            </div>

            <div>
                <Button onClick={handleLogout}>
                    ออกจากระบบ
                </Button>
            </div>
        </nav>
    )
}