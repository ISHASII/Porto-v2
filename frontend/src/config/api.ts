/**
 * Konfigurasi API Backend Golang
 * Menggunakan port 5005 (menghindari konflik port 8080 Apache, 5050 pgAdmin 4, dan 5000 Windows system)
 */
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5005';

