import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default {
  // Obtener todos los superhéroes
  getAllSuperheroes() {
    return api.get('/superheroes');
  },

  // Obtener superhéroes de Marvel
  getMarvelSuperheroes() {
    return api.get('/superheroes/casa/marvel');
  },

  // Obtener superhéroes de DC
  getDCSuperheroes() {
    return api.get('/superheroes/casa/dc');
  },

  // Obtener un superhéroe por ID
  getSuperheroById(id) {
    return api.get(`/superheroes/${id}`);
  },

  // Crear superhéroe
  createSuperhero(data) {
    return api.post('/superheroes', data);
  },

  // Actualizar superhéroe
  updateSuperhero(id, data) {
    return api.put(`/superheroes/${id}`, data);
  },

  // Eliminar superhéroe
  deleteSuperhero(id) {
    return api.delete(`/superheroes/${id}`);
  },

  // Health check
  healthCheck() {
    return api.get('/health');
  },
};
