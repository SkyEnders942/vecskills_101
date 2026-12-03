import { format } from "date-fns"
import { th } from "date-fns/locale"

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
        bg_color: "bg-blue-50",
        text_color: "text-blue-500"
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

export const RoleList = [
    {
        id: 1,
        label: "ผู้ใช้",
        value: "user"
    },
    {
        id: 2,
        label: "ช่างเทคนิค",
        value: "technician"
    },
    {
        id: 3,
        label: "ผู้ดูเเล",
        value: "admin"
    },
]

export const TimeLocal = (time) => format(time, "hh:mm / dd MMM yyyy ", { locale: th })

export const Role = (role) => {
    switch (role) {
        case UserRole: return "ผู้ใช้"
        case TechnicianRole: return "ช่างเทคนิค"
        case AdminRole: return "ผู้ดูเเล"
        default: return "ไม่รู้จัก"
    }
}

export const StatusList = [
    {
        id: 1,
        label: "รอดำเนินการ",
        value: "pending",
    },
    {
        id: 2,
        label: "กำลังดำเนินการ",
        value: "progress",
    },
    {
        id: 3,
        label: "ไม่สำเร็จ",
        value: "failed",
    },
    {
        id: 4,
        label: "ยกเลิก",
        value: "cancelled",
    },
    {
        id: 5,
        label: "เสร็จสิ้น",
        value: "done",
    },
]

