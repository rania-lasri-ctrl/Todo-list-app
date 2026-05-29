import axios from 'axios';

const api = axios.create({
 baseURL: 'https://todo-list-api-nine-bay.vercel.app/api',
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      // Nous envoyons le jeton au format standard (Bearer)
      config.headers['Authorization'] = `Bearer ${token}`;
      
      // Nous envoyons également le jeton dans l'en-tête x-auth-token 
      config.headers['x-auth-token'] = token;
      
//Nous l'envoyons en texte brut au cas où le serveur le lirait directement.
      config.headers['token'] = token;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);


export default api;