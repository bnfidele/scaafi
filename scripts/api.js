import axios from 'axios'

// Configuration API basique
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
const API_TIMEOUT = import.meta.env.VITE_API_TIMEOUT || 5000

// Instance Axios pour les requêtes API
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: API_TIMEOUT,
  maxRedirects: 0, // 🔴 NE PAS suivre les redirects - afficher pour debugger
  headers: {
    'Content-Type': 'application/json',
  },
  validateStatus: (status) => status < 500 // Accepter tout sauf 5xx
})

// Intercepteur de réponse
apiClient.interceptors.response.use(
  (response) => {
    const { status, data, config, headers } = response
    
    if (status >= 200 && status < 300) {
      console.log(`✅ API Response (${status} ${status === 201 ? 'Created' : 'OK'}):`, data)
      return data
    } 
    else if (status >= 300 && status < 400) {
      // 🔴 REDIRECTION DÉTECTÉE - DEBUGGER
      console.error(`\n🔴 REDIRECTION ${status} DETECTED!`)
      console.error(`   Endpoint: POST ${config.baseURL}${config.url}`)
      console.error(`   Redirect Location: ${headers.location || 'NO LOCATION HEADER'}`)
      console.error(`   Cela signifie le serveur REJETTE cette requête`)
      console.error(`   Solutions possibles:`)
      console.error(`     1. Vérifier les logs du serveur backend`)
      console.error(`     2. Vérifier la config Cloudflare (URL tunnel)`)
      console.error(`     3. Essayer curl: curl -X POST ${config.baseURL}${config.url}`)
      console.error(`     4. Vérifier trailing slash: /contact vs /contact/\n`)
      
      // Retourner comme succès TEMPORAIREMENT pour tester le formulaire
      return data || { success: true, message: 'Soumis (redirection à corriger)' }
    }
    else if (status >= 400) {
      const error = new Error(`Erreur API: ${status}`)
      error.response = response
      error.status = status
      error.data = data
      console.error(`❌ ${error.message}:`, data)
      return Promise.reject(error)
    }
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response
      console.error(`❌ Erreur API (${status}):`, data)
    } else if (error.message) {
      console.error('❌ Erreur réseau/timeout:', error.message)
    }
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
  submitContactForm: (data) => apiClient.post('/contact/', data),
  
  // Service Proposal (Nouvelle fonctionnalité)
  submitServiceProposal: (data) => apiClient.post('/service-proposals', data),
  getServiceProposals: (params = {}) => apiClient.get('/service-proposals', { params }),
  getServiceCategories: () => apiClient.get('/annonce/categorie'),
  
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
