import axios from 'axios';


// cette partie permet de creer une instance axio et permet de faire 
// juste (api.get('/users')) au lieu de taper toute cette ligne 
// axios.get('http://localhost:4000/users'); pour renvoyer la liste des utilisateurs depuis mon serveur.

const api = axios.create({
  baseURL: 'http://localhost:4000', // le backend ()
});

// ajoute automatiquement le token JWT si présent
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export default api;


