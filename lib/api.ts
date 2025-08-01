import axios from 'axios';

const baseURL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
console.log('🛠️  API baseURL =', baseURL);

export const api = axios.create({ baseURL });