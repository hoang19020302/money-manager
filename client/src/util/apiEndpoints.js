export const API_ENDPOINTS = {
    LOGIN: '/login',
    REGISTER: '/register',
    PROFILE: '/me',
    STATUS: '/status',
    HEALTH: '/health',
    ACTIVATE: '/activate',
    INCOME: '/income',
    EXPENSE: '/expense',
    GET_ALL_CATEGORY: '/categories',
    FILTER: '/filter',
    UPLOAD_IMAGE: `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_NAME}/image/upload`,
}