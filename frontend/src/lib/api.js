import axios from 'axios'

export const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export const API = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': "application/json"
    },
    withCredentials: true
})

export const APIUpload = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'multipart/form-data'
    },
    withCredentials: true
})