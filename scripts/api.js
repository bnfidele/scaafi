import axios from 'axios'

// Configuration API basique
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 5000

// Instance Axios pour les requêtes API
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Intercepteur de requête
apiClient.interceptors.request.use(
  (config) => {
    // Récupérer le token depuis .env
    const token = import.meta.env.VITE_AUTH_TOKEN
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Intercepteur de réponse
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    console.error('Erreur API:', error)
    return Promise.reject(error)
  }
)

// Fonctions utilitaires pour les appels API
export const apiService = {
  // Méthode générique GET
  get: (endpoint, params = {}) => apiClient.get(endpoint, { params }),
  
  // Articles
  getArticles: (params = {}) => apiClient.get('/articles', { params }),
  getArticleById: (id) => apiClient.get(`/articles/${id}`),
  
  // Missions
  getMissions: (params = {}) => apiClient.get('/missions', { params }),
  getMissionById: (id) => apiClient.get(`/missions/${id}`),
  
  // Contact
  submitContactForm: (data) => apiClient.post('/contact', data),
  
  // Service Proposal (Nouvelle fonctionnalité)
  submitServiceProposal: (data) => apiClient.post('/service-proposals', data),
  getServiceProposals: (params = {}) => apiClient.get('/service-proposals', { params }),
  getServiceCategories: () => apiClient.get('/service-categories'),
  
  // Partner
  getPartners: () => apiClient.get('/partners'),
  
  // Testimonials
  getTestimonials: () => apiClient.get('/testimonials'),
  
  // Values
  getValues: () => apiClient.get('/values'),

  // Channel messaging (post a message to an external channel / notification service)
  postChannelMessage: (data) => apiClient.post('/channels/message', data),
}

export default apiClient
