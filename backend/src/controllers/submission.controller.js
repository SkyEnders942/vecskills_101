import { validationResult } from 'express-validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { db } from '../lib/db.js'
import { env } from '../env.js'
import { writeFileSync, rmSync } from "fs"
import { uploadPath } from "../lib/utils.js"

export async function UserSubmissions(req, res) {
    try {
        const userId = req.userId
        if (!userId) return res.error(401, "ไม่พบข้อมูลผู้ใช้")

        let page = parseInt(req.query.page) || 1
        let limit = parseInt(req.query.limit) || 10
        const offset = (page - 1) * limit

        const search = req.query.search
        const status = req.query.status

        let sql = ``, params = []

        sql = `
            SELECT COUNT(sub.submissionId) AS total FROM submissions sub
            LEFT JOIN users rv
                ON sub.reviewer = rv.userId
            WHERE sub.requester = ?
        `
        params.push(userId)

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( title LIKE ? OR description LIKE ? OR message LIKE ? ) `
            params.push(searchPatterns, searchPatterns, searchPatterns)
        }

        if (status) {
            sql += ` AND status = ?`
            params.push(status)
        }

        const [count] = await db.query(sql, params)
        const totalItems = count[0].total
        const totalPages = Math.ceil(totalItems / limit)

        sql = ``, params = []
        sql = `
            SELECT 
            sub.*, 
            rv.fullname AS reviewer_name ,
            ac.fileName
            FROM submissions sub
            LEFT JOIN users rv
                ON sub.reviewer = rv.userId
            LEFT JOIN attachments ac
                ON sub.submissionId = ac.submissionId
            WHERE sub.requester = ?
        `
        params.push(userId)

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( title LIKE ? OR description LIKE ? OR message LIKE ? ) `
            params.push(searchPatterns, searchPatterns, searchPatterns)
        }

        if (status) {
            sql += ` AND status = ?`
            params.push(status)
        }

        sql += ` \n 
            ORDER BY createdAt ASC
            LIMIT ? OFFSET ?
        `
        params.push(limit, offset)

        const [query] = await db.query(sql, params)

        return res.data(200, query, {
            page,
            itemsPerPage: limit,
            totalPages,
            totalItems,
        })

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูลการเเจ้งซ่อม")
    }
}

export async function GetSubmissionId(req, res) {
    try {
        const submissionId = req.params

        let sql = ``, params = []
        sql = `
            SELECT sub.*, rv.fullname AS reviewer_name, ac.fileName FROM submissions sub
            INNER JOIN users rv
                ON sub.reviewer = rv.userId
            LEFT JOIN attachments ac
                ON sub.submissionId = ac.submissionId
            WHERE sub.submissionId = ?
        `
        params.push(submissionId)

        const [query] = await db.query(sql, params)

        return res.data(200, query[0])

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูลการเเจ้งซ่อม")
    }
}


export async function Submissions(req, res) {
    try {

        let page = parseInt(req.query.page) || 1
        let limit = parseInt(req.query.limit) || 10
        const offset = (page - 1) * limit

        const search = req.query.search
        const status = req.query.status

        let sql = ``, params = []

        sql = `
            SELECT COUNT(sub.submissionId) AS total 
            FROM submissions sub

            LEFT JOIN users req
                ON sub.reviewer = req.userId

            LEFT JOIN users rv
                ON sub.reviewer = rv.userId
            WHERE 1 
        `

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( title LIKE ? OR description LIKE ? OR message LIKE ? ) `
            params.push(searchPatterns, searchPatterns, searchPatterns)
        }

        if (status) {
            sql += ` AND status = ?`
            params.push(status)
        }

        const [count] = await db.query(sql, params)
        const totalItems = count[0].total
        const totalPages = Math.ceil(totalItems / limit)

        sql = ``, params = []
        sql = `
            SELECT 
                sub.*,
                rv.fullname AS reviewer_name ,
                req.fullname AS requester_name,
                ac.fileName
            FROM submissions sub

            INNER JOIN users req
                ON sub.requester = req.userId

            LEFT JOIN users rv
                ON sub.reviewer = rv.userId

            LEFT JOIN attachments ac
                ON sub.submissionId = ac.submissionId
            WHERE 1 
        `

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( title LIKE ? OR description LIKE ? OR message LIKE ? ) `
            params.push(searchPatterns, searchPatterns, searchPatterns)
        }

        if (status) {
            sql += ` AND status = ?`
            params.push(status)
        }

        sql += ` \n 
            ORDER BY createdAt ASC
            LIMIT ? OFFSET ?
        `
        params.push(limit, offset)

        const [query] = await db.query(sql, params)

        return res.data(200, query, {
            page,
            itemsPerPage: limit,
            totalPages,
            totalItems,
        })

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูลการเเจ้งซ่อม")
    }
}

export async function CreateSubmission(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { title, description } = req.body

        const [query] = await db.query(`
            INSERT INTO submissions ( requester, title , description )
            VALUES ( ? , ? , ? )
        `, [req.userId, title, description])

        return res.success(201, "สร้างข้อมูลการเเจ้งซ่อมสำเร็จ", {
            submissionId: query.insertId
        })

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการสร้างข้อมูลการเเจ้งซ่อม")
    }
}

export async function EditSubmission(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { submissionId } = req.params
        const { title, description } = req.body

        const [query] = await db.query(`
            UPDATE submissions 
            SET title = ? , description = ?
            WHERE submissionId = ?
        `, [title, description, submissionId])

        return res.success(200, "เเก้ไขข้อมูลการเเจ้งซ่อมสำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการเเก้ไขข้อมูลการเเจ้งซ่อม")
    }
}

export async function DeleteSubmission(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { submissionId } = req.params

        const [query] = await db.query(`
            DELETE FROM submissions             
            WHERE submissionId = ?
        `, [submissionId])

        return res.success(200, "ลบข้อมูลการเเจ้งซ่อมสำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการรลบข้อมูลการเเจ้งซ่อม")
    }
}

export async function ReviewSubmission(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const userId = req.userId
        if (!userId) return res.error(401, "ไม่พบข้อมูลผู้ใช้")

        const { submissionId } = req.params
        const { status, message, note } = req.body

        await db.query(`
            UPDATE submissions 
            SET status = ? , message = ? , note = ? , reviewer = ? , updatedAt = ?
            WHERE submissionId = ?
        `, [status, message, note, userId, new Date(Date.now()), submissionId])

        return res.success(200, "อัพเดทสถานะข้อมูลการเเจ้งซ่อมสำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการอัพเดทข้อมูลการเเจ้งซ่อม")
    }
}

export async function UploadFile(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณาระบุข้อมูลให้ถูกต้อง", errors.array())
        }

        const { submissionId } = req.params
        const file = req.file

        const [findSub] = await db.query(`
            SELECT * FROM submissions
            WHERE submissionId = ?
        `, [submissionId])

        const submission = findSub[0] ?? null
        if (!submission) return res.error(404, "ไม่พบข้อมูลการเเจ้งซ่อมนี้ในระบบ")

        const [findFile] = await db.query(`
            SELECT * FROM attachments
            WHERE submissionId = ?
        `, [submissionId])

        if (findFile[0]) return res.error(409, "พบไฟล์เเนบในระบบเเล้ว")


        const originalName = file.originalname
        const extension = originalName.split(".").pop()
        const fileName = `${crypto.randomUUID()}.${extension}`

        writeFileSync(`${uploadPath}/${fileName}`, file.buffer)

        await db.query(`
            INSERT INTO attachments ( submissionId , originalName , fileName )
            VALUES ( ? , ? , ? )
            `, [submissionId, originalName, fileName])

        return res.success(201, "เพิ่มไฟล์เเนบข้อมูลการเเจ้งซ่อมสำเร็จ", {
            path: fileName
        })

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการเพิ่มไฟล์เเนบข้อมูลการเเจ้งซ่อม")
    }
}

export async function ReplaceFile(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณาระบุข้อมูลให้ถูกต้อง", errors.array())
        }

        const { submissionId } = req.params
        const file = req.file

        const [findSub] = await db.query(`
            SELECT * FROM submissions
            WHERE submissionId = ?
        `, [submissionId])

        const submission = findSub[0] ?? null
        if (!submission) return res.error(404, "ไม่พบข้อมูลการเเจ้งซ่อมนี้ในระบบ")

        const [findFile] = await db.query(`
            SELECT * FROM attachments
            WHERE submissionId = ?
        `, [submissionId])
        const attachment = findFile[0] ?? null
        if (!attachment) return res.error(409, "ไม่พบไฟล์เเนบในระบบ")

        // await rmSync(`${uploadPath}/${attachment.fileName}`)

        const originalName = file.originalname
        const extension = originalName.split(".").pop()
        const fileName = `${crypto.randomUUID()}.${extension}`

        writeFileSync(`${uploadPath}/${fileName}`, file.buffer)

        await db.query(`
            UPDATE attachments 
            SET originalName = ? , fileName = ?
            WHERE submissionId = ?
            `, [originalName, fileName, submissionId])

        return res.success(200, "เเก้ไขไฟล์เเนบข้อมูลการเเจ้งซ่อมสำเร็จ", {
            path: fileName
        })

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการเเก้ไขไฟล์เเนบข้อมูลการเเจ้งซ่อม")
    }
}