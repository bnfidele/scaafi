// Import des styles Tailwind en PREMIER
import '../styles/main.css'
import '../styles/ux-improvements.css'

// Import Alpine.js
import Alpine from 'alpinejs'

// Import de l'application
import { appData, contactFormComponent, contactInformationComponent, testimonialsCarousel, initPartnersSlider, articleData, articleDetailData, proposeServiceComponent } from './app.js'

// Rendre tous les composants accessibles globalement pour Alpine.js
window.appData = appData
window.contactFormComponent = contactFormComponent
window.contactInformationComponent = contactInformationComponent
window.testimonialsCarousel = testimonialsCarousel
window.initPartnersSlider = initPartnersSlider
window.articleData = articleData
window.articleDetailData = articleDetailData
window.proposeServiceComponent = proposeServiceComponent

// Fonction pour cacher le loader
const hideLoader = () => {
  const loader = document.getElementById('app-loader')
  if (loader) {
    loader.classList.add('hidden')
    // Nettoyer après la transition
    setTimeout(() => {
      loader.style.display = 'none'
    }, 500)
  }
}

// Fonction pour gérer la navigation d'ancre
const handleAnchorNavigation = () => {
  const hash = window.location.hash.slice(1) // Supprimer le #
  
  if (hash) {
    // Attendre que le DOM soit prêt
    setTimeout(() => {
      const element = document.getElementById(hash)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        element.focus({ preventScroll: true })
        console.log(`✅ Navigated to anchor: ${hash}`)
      }
    }, 100)
  }
}

// Initialiser Alpine.js dès quand le DOM est prêt
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    Alpine.start()
    hideLoader()
    handleAnchorNavigation()  // Gérer les ancres
    console.log('✅ Application SCAAFI démarrée | DOM prêt | CSS appliqué')
  })
} else {
  // DOM déjà prêt
  Alpine.start()
  hideLoader()
  handleAnchorNavigation()  // Gérer les ancres
  console.log('✅ Application SCAAFI démarrée | DOM déjà prêt | CSS appliqué')
}

// Listener pour les changements d'ancre (boutons navigateur back/forward)
window.addEventListener('hashchange', handleAnchorNavigation)

// Intercepter les clics de lien pour navigation douce
document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]')
  
  if (link && !link.href.includes('?page=')) {
    e.preventDefault()
    const sectionId = link.href.split('#')[1]
    
    if (sectionId) {
      // Mettre à jour l'URL sans rechargement
      window.history.pushState({}, '', `#${sectionId}`)
      
      // Naviguer vers la section
      const element = document.getElementById(sectionId)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        element.focus({ preventScroll: true })
        console.log(`✅ Scrolled to section: ${sectionId}`)
      }
    }
  }
})

// Fallback: cacher le loader après 3 secondes max (au cas où)
setTimeout(() => {
  hideLoader()
}, 3000)

// ========================================
// AMÉLIORATIONS UX GLOBALES
// ========================================

/**
 * Toast/Notification System
 * Pour afficher des messages utilisateur
 */
window.showNotification = (message, type = 'info', duration = 3000) => {
  const toast = document.createElement('div')
  toast.className = `message message-${type} fixed bottom-4 right-4 z-50 max-w-sm animate-fade-in-up`
  
  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ'
  }
  
  toast.innerHTML = `
    <span class="message-icon">${icons[type] || icons.info}</span>
    <span>${message}</span>
  `
  
  document.body.appendChild(toast)
  
  setTimeout(() => {
    toast.remove()
  }, duration)
}

/**
 * Page Loading State
 * Montre un loading pendant les transitons de page
 */
window.showPageLoading = () => {
  const loader = document.getElementById('app-loader')
  if (loader) {
    loader.classList.remove('hidden')
    loader.style.display = 'flex'
  }
}

window.hidePageLoading = () => {
  setTimeout(() => {
    hideLoader()
  }, 300)
}

/**
 * Smooth page transitions
 * Ajoute des animations pour les transitions de page
 */
const originalFetch = window.fetch
window.fetch = function(...args) {
  // Afficher le loader lors des requêtes
  return originalFetch.apply(this, args)
}

/**
 * Debounce utility
 * Útile pour les événements comme scroll/resize
 */
window.debounce = (fn, delay = 300) => {
  let timeoutId
  return function(...args) {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn.apply(this, args), delay)
  }
}

/**
 * Intersection Observer pour animations au scroll
 * Ajoute des animations quand les éléments deviennent visibles
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in')
      // Ne pas observer à nouveau
      observer.unobserve(entry.target)
    }
  })
}, observerOptions)

// Observer tous les éléments avec la classe 'animate-on-scroll'
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.animate-on-scroll').forEach(el => {
    observer.observe(el)
  })
})

/**
 * Keyboard navigation
 * Améliore l'accessibilité avec les touches clavier
 */
document.addEventListener('keydown', (e) => {
  // Échap pour fermer les modales
  if (e.key === 'Escape') {
    const event = new CustomEvent('closeModal')
    document.dispatchEvent(event)
  }
  
  // Alt + S pour scroll au haut
  if (e.altKey && e.key === 's') {
    e.preventDefault()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
})

/**
 * Auto-hide success messages
 * Les messages de succès des formulaires disparaissent automatiquement
 */
const hideSuccessMessages = () => {
  const messages = document.querySelectorAll('.message-success')
  messages.forEach(msg => {
    setTimeout(() => {
      msg.style.opacity = '0'
      msg.style.transform = 'translateY(-10px)'
      setTimeout(() => msg.remove(), 300)
    }, 3000)
  })
}

// Écouter les changements DOM pour les nouveaux messages
const mutationObserver = new MutationObserver((mutations) => {
  hideSuccessMessages()
})

mutationObserver.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: false
})

/**
 * Logging amélioré
 * Pour suivre les actions utilisateur
 */
const log = {
  info: (message) => console.log(`ℹ️  ${message}`),
  success: (message) => console.log(`✅ ${message}`),
  error: (message) => console.error(`❌ ${message}`),
  warn: (message) => console.warn(`⚠️  ${message}`)
}

window.log = log

// Log le démarrage final
log.success('Application fully loaded with all UX improvements')
log.info('Notification system ready - use window.showNotification()')
log.info('Page loading ready - use window.showPageLoading() / hidePageLoading()')
