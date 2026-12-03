import express from 'express'
import cors from 'cors'
import cookie from 'cookie-parser'
import { env } from './env.js'
import { AuthRoute } from './routers/auth.route.js'
import { SubmissionRoute } from './routers/submission.route.js'
import { UserRoute } from './routers/user.route.js'
import { IOTRoute } from './routers/iot.route.js'
import { AuthMiddleware, ResponseMiddleware } from './middleware.js'
import { mkdirSync, existsSync } from "fs"
import { uploadPath } from "./lib/utils.js"

if (!existsSync(uploadPath)) {
    mkdirSync(uploadPath)
}

const app = express()
    .use(express.json())
    .use(cors({
        origin: env.FRONTEND_URL,
        credentials: true
    }))
    .use(cookie())
    .use(ResponseMiddleware)
    .use(AuthMiddleware)

    .use("/api/auth", AuthRoute)
    .use("/api/submissions", SubmissionRoute)
    .use("/api/users", UserRoute)
    .use("/api/iot", IOTRoute)
    .use("/public" , express.static(uploadPath))
    .listen(env.PORT)



export default app