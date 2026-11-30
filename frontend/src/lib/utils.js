export { cn } from "cn"

export const IsSuccess = (code) => code >= 200 && code <= 299

export const UserRole = "user"
export const TechnicianRole = "technician"
export const AdminRole = "admin"

export const Status = {
    pending: {
        label: "รอดำเนินการ",
        bg_color: "bg-orange-100",
        text_color: "text-orange-400"
    },
    progress: {
        label: "กำลังดำเนินการ",
        bg_color: "bg-blue-200",
        text_color: "text-blue-400"
    },
    failed: {
        label: "ไม่สำเร็จ",
        bg_color: "bg-red-200",
        text_color: "text-red-400"
    },
    cancelled: {
        label: "ยกเลิก",
        bg_color: "bg-red-200",
        text_color: "text-red-400"
    },
    done: {
        label: "เสร็จสิ้น",
        bg_color: "bg-green-200",
        text_color: "text-green-400"
    },
}