// src/services/api.js
import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'https://revisafacil-api.onrender.com/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Disciplinas
export const getDisciplinas = () => api.get('/Disciplinas');
export const getDisciplina = (id) => api.get(`/Disciplinas/${id}`);
export const createDisciplina = (data) => api.post('/Disciplinas', data);
export const updateDisciplina = (id, data) => api.put(`/Disciplinas/${id}`, data);
export const deleteDisciplina = (id) => api.delete(`/Disciplinas/${id}`);

// Assuntos
export const getAssuntos = () => api.get('/Assuntos');
export const getAssunto = (id) => api.get(`/Assuntos/${id}`);
export const createAssunto = (data) => api.post('/Assuntos', data);
export const updateAssunto = (id, data) => api.put(`/Assuntos/${id}`, data);
export const deleteAssunto = (id) => api.delete(`/Assuntos/${id}`);

// Dashboard
export const getDashboardData = () => api.get('/Dashboard/data');
export const sincronizarRevisoes = () => api.post('/Dashboard/sincronizar');

// Notas Calendário
export const getNotas = (inicio, fim) => api.get('/NotasCalendario', { params: { inicio, fim } });
export const createNota = (data) => api.post('/NotasCalendario', data);
export const updateNota = (id, data) => api.put(`/NotasCalendario/${id}`, data);
export const deleteNota = (id) => api.delete(`/NotasCalendario/${id}`);

export default api;