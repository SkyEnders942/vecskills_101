import z from 'zod'

export const LoginSchema = z.object({
    username: z.string().min(1, "กรุณากรอกชื่อผู้ใช้"),
    password: z.string().min(1, "กรุณากรอกรหัสผ่าน")
})

export const SubmissionCreate = z.object({
    title: z.string().min(1, "กรุณากรอกฟอร์ม"),
    description: z.string().min(1, "กรุณากรอกฟอร์ม"),
    file: z.file({ error: "กรุณาเเนบไฟล์" })
        .refine((file) => file.type === "application/pdf", {
            error: "กรุณาเเนบไฟล์เป็น pdf เท่านั้น"
        })
})

export const Attachment = z.object({

})