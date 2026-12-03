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

export const SubmissionEdit = z.object({
    title: z.string().min(1, "กรุณากรอกฟอร์ม"),
    description: z.string().min(1, "กรุณากรอกฟอร์ม"),
    file: z.file({ error: "กรุณาเเนบไฟล์" })
        .refine((file) => file.type === "application/pdf", {
            error: "กรุณาเเนบไฟล์เป็น pdf เท่านั้น"
        }).nullable()
})


export const CreateUserSchema = z.object({
    fullname: z.string().min(1, "กรุณากรอกชื่อนาม-สกุล"),
    username: z.string().min(1, "กรุณากรอกชื่อผู้ใช้"),
    password: z.string().min(1, "กรุณากรอกรหัสผ่าน"),
    role: z.string().min(1, "กรุณาระบุสิทธิ์")
})


export const EditUserSchema = z.object({
    fullname: z.string().min(1, "กรุณากรอกชื่อนาม-สกุล"),
    username: z.string().min(1, "กรุณากรอกชื่อผู้ใช้"),
    role: z.string().min(1, "กรุณาระบุสิทธิ์")
})

export const ReviewSubmissionSchema = z.object({
    status: z.string().min(1, "กรุณาระบุสถานะ"),
    message: z.string().min(1, "กรุณาระบุข้อความ"),
    note: z.string().nullish(),
})
