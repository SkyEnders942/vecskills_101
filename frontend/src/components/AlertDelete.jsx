import { CheckCircle, TriangleAlert, X } from "lucide-react"
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogHeader, AlertDialogMedia, AlertDialogTitle, AlertDialogTrigger } from "./ui/alert-dialog"
import { useState } from "react"

export const AlertDelete = ({ trigger, title, onHandle }) => {
    const [open, setOpen] = useState(false)

    return (
        <AlertDialog open={open} onOpenChange={setOpen}>
            <AlertDialogTrigger>
                {trigger}
            </AlertDialogTrigger>

            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogMedia>
                        <TriangleAlert className="text-red-500" />
                    </AlertDialogMedia>
                    <AlertDialogTitle>
                        {title}
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                        หากคุณดำเนินการนี้เเล้วจะไม่สามารถกู้คืนข้อมูลนี้ได้อีก
                    </AlertDialogDescription>
                </AlertDialogHeader>

                <AlertDialogCancel>
                    <X /> ยกเลิก
                </AlertDialogCancel>

                <AlertDialogAction onClick={() => {
                    setOpen(false)
                    onHandle()
                }}>
                    <CheckCircle /> ดำเนินการ
                </AlertDialogAction>
            </AlertDialogContent>
        </AlertDialog>
    )
}