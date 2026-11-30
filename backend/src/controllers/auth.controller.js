import { validationResult } from 'express-validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { db } from '../lib/db.js'
import { env } from '../env.js'

export async function CheckSession(token) {
    try {
        const verify = await jwt.decode(token, env.JWT_SECRET)
        if (!verify) return null

        const [findUser] = await db.query(`
            SELECT userId, fullname, username, role, createdAt
            FROM users WHERE userId = ? LIMIT 1
        `, [verify.userId])

        return findUser[0] ?? null

    } catch (error) {
        console.error(error)
        return null
    }
}

export async function GetMe(req, res) {
    try {
        if (!req.token) return res.error(401, "ไม่พบเซสซั่น กรุณาเข้าสู่ระบบ")
        const result = await CheckSession(req.token)
        if (!result) {
            res.clearCookie("auth_token")
            return res.error(401, "เซสซั่นไม่ถูกต้อง กรุณาเข้าสู่ระบบ")
        }

        return res.data(200, result)

    } catch (error) {
        console.error(error)
        res.clearCookie("auth_token")
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูลเซสซั่น")
    }
}


export async function Login(req, res) {
    try {
        const errors = validationResult(req)
        if (!errors.isEmpty()) {
            return res.error(422, "กรุณากรอกข้อมูลให้ถูกต้อง", errors.array())
        }

        const { username, password } = req.body

        const [findUser] = await db.query(`
            SELECT * FROM users WHERE username = ?
        `, [username])

        const user = findUser[0] ?? null
        if (!user) return res.error(404, "ไม่พบผู้ใช้ในระบบ")

        if (!await bcrypt.compareSync(password, user.password)) return res.error(401, "ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง")

        delete user.password
        const token = await jwt.sign({
            ...user,
            exp: Date.now() + 3600 * 60 * 60 * 60
        }, env.JWT_SECRET)

        res.cookie("auth_token", token)

        return res.success(200, "เข้าสู่ระบบสำเร็จ", user)

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการ เข้าสู่ระบบ")
    }
}

export async function Logout(req, res) {
    try {
        if (!req.token) return res.error(401, "ไม่พบเซสซั่น")

        res.clearCookie("auth_token")

        return res.success(204)

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการออกจากระบบ")
    }
}