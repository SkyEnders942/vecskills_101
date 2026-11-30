import { validationResult } from 'express-validator'
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { db } from '../lib/db.js'
import { env } from '../env.js'

export async function GetIOT(req, res) {
    try {
        const [query] = await db.query(`
            SELECT
                DATE_FORMAT(recordAt, '%H:00') AS hour,
                ROUND( AVG(temperature) , 2) AS temperature,
                ROUND(AVG(humidity), 2) AS humidity,
                ROUND(AVG(pressure), 2) AS pressure
            FROM iot
            WHERE recordAt >= DATE_SUB(NOW() , INTERVAL 12 HOUR)
            GROUP BY hour
            ORDER BY hour ASC
        `)

        return res.data(200, query)

    } catch (error) {
        console.error(error)
        return res.error(500, "เกิดข้อผิดพลาดในการรับข้อมูล IOT")
    }
}