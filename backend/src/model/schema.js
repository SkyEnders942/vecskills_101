import { body, param } from 'express-validator'

export const LoginModel = [
    body("username")
        .notEmpty()
        .withMessage("กรุณากรอกชื่อผู้ใช้"),
    body("password")
        .notEmpty()
        .withMessage("กรุณากรอกรหัสผ่าน")
]

export const SubmissionModel = [
    body("title")
        .notEmpty()
        .withMessage("กรุณาระบุหัวข้อ"),
    body("description")
        .notEmpty()
        .withMessage("กรุณาระบุคำอธิบาย")
]

export const ReviewSubmissionModel = [
    body("status")
        .notEmpty()
        .withMessage("กรุณาระบุสถานะ"),
    body("message")
        .notEmpty()
        .withMessage("กรุณาระบุข้อความ"),
    body("note")
]

export const AttachmentModel = [
    param("submissionId")
        .notEmpty()
        .withMessage("กรุณาระบุหมายเลขเเจ้งซ่อม"),
    body("file")
        .custom((value, { req }) => {
            if (!req.file) throw new Error("กรุณาเเนบไฟล์")

            const allowTypes = ["application/pdf", "text/yaml"]
            if (!allowTypes.includes(req.file.mimetype)) throw new Error("รูปแบบไฟล์ที่เเนบไม่ถูกต้อง")

            return true
        })
]

export const UserModel = [
    ...LoginModel,
    body("fullname")
        .notEmpty()
        .withMessage("กรุณาระบุชื่อนาม-สกุล"),
    body("role")
        .notEmpty()
        .withMessage("กรุณาระบุระดับผู้ใช้")
]


export const UpdateUserModel = [
    body("username")
        .notEmpty()
        .withMessage("กรุณากรอกชื่อผู้ใช้"),
    body("fullname")
        .notEmpty()
        .withMessage("กรุณาระบุชื่อนาม-สกุล"),
    body("role")
        .notEmpty()
        .withMessage("กรุณาระบุระดับผู้ใช้")
]
