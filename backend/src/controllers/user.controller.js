import { validationResult } from 'express-validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { db } from '../lib/db.js'
import { env } from '../env.js'

export async function GetUsers(req, res) {
    try {

        let page = parseInt(req.query.page) || 1
        let limit = parseInt(req.query.limit) || 10
        const offset = (page - 1) * limit

        const search = req.query.search
        const role = req.query.role

        let sql = ``, params = []

        sql = `
            SELECT COUNT(userId) AS total FROM users
            WHERE 1 
        `

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( fullname LIKE ? OR username LIKE ? ) `
            params.push(searchPatterns, searchPatterns)
        }

        if (role) {
            sql += ` AND role = ?`
            params.push(role)
        }

        const [count] = await db.query(sql, params)
        const totalItems = count[0].total
        const totalPages = Math.ceil(totalItems / limit)

        sql = ``, params = []
        sql = `
            SELECT * FROM users
            WHERE 1 
        `

        if (search) {
            const searchPatterns = `%${search}%`
            sql += ` AND ( fullname LIKE ? OR username LIKE ? ) `
            params.push(searchPatterns, searchPatterns)
        }

        if (role) {
            sql += ` AND role = ?`
            params.push(role)
        }

        sql += ` \n 
            ORDER BY userId ASC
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
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูลผู้ใช้")
    }
}

export async function CreateUser(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { fullname, username, password, role } = req.body

        const [findUser] = await db.query(`
            SELECT * FROM users WHERE username = ?
        `, [username])

        const user = findUser[0] ?? null
        if (user) return res.error(409, "มีชื่อผู้ใช้นี้ในระบบเเล้ว")

        const hashPassword = await bcrypt.hash(password, 10)

        await db.query(`
            INSERT INTO users ( fullname, username , password , role )
            VALUES ( ? , ? , ? , ? )
        `, [fullname, username, hashPassword, role])

        return res.success(201, "สร้างผู้ใช้สำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการสร้างผู้ใช้")
    }
}

export async function EditUser(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { userId } = req.params
        const { fullname, username, role } = req.body

        const [findUser] = await db.query(`
            SELECT * FROM users WHERE userId = ?
        `, [userId])

        const user = findUser[0] ?? null
        if (!user) return res.error(409, "ไม่พบผู้ใช้นี้ในระบบ")

        await db.query(`
            UPDATE users 
            SET fullname = ? , username = ? , role = ? 
            WHERE userId = ?
        `, [fullname, username, role, userId])

        return res.success(200, "อัพเดทผู้ใช้สำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการอัพเดทผู้ใช้")
    }
}

export async function DeleteUser(req, res) {
    try {
        const { userId } = req.params
        const { fullname, username, role } = req.body

        const [findUser] = await db.query(`
            SELECT * FROM users WHERE userId = ?
        `, [userId])

        const user = findUser[0] ?? null
        if (!user) return res.error(409, "ไม่พบผู้ใช้นี้ในระบบ")

        await db.query(`
            DELETE FROM users 
            WHERE userId = ?
        `, [fullname, username, role, userId])

        return res.success(200, "ลบผู้ใช้สำเร็จ")

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการลบผู้ใช้")
    }
}