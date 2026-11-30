import dotenv from 'dotenv'

dotenv.config()

const ENV_KEYS = ["PORT", "JWT_SECRET", "FRONTEND_URL", "DB_HOST", "DB_NAME", "DB_USER"]

const ENV_LIST = {}

for (const env of ENV_KEYS) {
    const value = process.env[env]
    if (!value) throw new Error(`Missing env ${env}...`)
    ENV_LIST[env] = value
}

export const env = ENV_LIST