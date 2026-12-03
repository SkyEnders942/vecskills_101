import mysql2 from 'mysql2/promise'
import { env } from '../env.js'

export const db = mysql2.createPool({
    host: env.DB_HOST,
    database: env.DB_NAME,
    user: env.DB_USER,
    password: env.DB_PASSWORD
})

db.on("connection" , () => console.log("Database is connected"))