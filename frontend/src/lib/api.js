const API_BASE_URL = (import.meta.env.BACKEND_URL || '').replace(/\/$/, '')

export const apiUrl = (path) => `${API_BASE_URL}${path}`
