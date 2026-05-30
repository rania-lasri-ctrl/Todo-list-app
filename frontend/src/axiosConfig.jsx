import axios from 'axios';

const api = axios.create({
  baseURL: 'https://todo-list-api-nine-bay.vercel.app/api',
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // إرسال التوكين بالطريقتين الأكثر شيوعاً لتغطية أي أسلوب متبع في ملف الـ auth middleware لديكِ
      config.headers['Authorization'] = `Bearer ${token}`;
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default api;