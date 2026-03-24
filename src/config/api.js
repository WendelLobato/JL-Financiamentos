// src/config/api.js
const API_BASE_URL = 'http://192.168.0.46:8585';

export const API_CONFIG = {
  BASE_URL: API_BASE_URL,
  ENDPOINTS: {
    AUTH: {
      LOGIN: `${API_BASE_URL}/auth/login`,
      // Adicione outros endpoints conforme necessário
    },
  }
};

// Função helper para facilitar o uso
export const getApiUrl = (endpoint) => {
  return `${API_BASE_URL}${endpoint}`;
};