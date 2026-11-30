import { CheckSession } from "./controllers/auth.controller.js"

export const ResponseMiddleware = async (req, res, next) => {

    res.success = (statusCode = 200, message = "", data, moreData) => {
        res.status(statusCode).json({
            success: true,
            message,
            data,
            meta: {
                timestamp: new Date(),
                ...moreData
            }
        })
    }

    res.data = (statusCode = 200, data, moreData) => {
        res.status(statusCode).json({
            success: true,
            data,
            meta: {
                timestamp: new Date(),
                ...moreData
            }
        })
    }

    res.error = (statusCode = 500, message, errors, moreData) => {
        res.status(statusCode).json({
            success: false,
            message,
            errors,
            meta: {
                timestamp: new Date(),
                ...moreData
            }
        })
    }

    next()
}

export const AuthMiddleware = async (req, res, next) => {
    const token = req.cookies.auth_token
    req.token = token || null

    const user = await CheckSession(token) || null
    req.user = user || null
    req.userId = user?.userId || null
    req.role = user?.role || null

    next()
}
