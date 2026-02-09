// Main Application Component for Alpine.js
import { apiService } from './api.js'

// Données locales fallback
const fallbackMissions = [
    { id: 1, title: 'Program santé maternelle', category: 'sante', emoji: '🏥', description: 'Services maternels', fullDescription: 'Santé maternelle et infantile dans 15 villages' },
    { id: 2, title: 'Éducation enfants', category: 'education', emoji: '📚', description: 'Accès à l\'éducation', fullDescription: 'Écoles et formation d\'enseignants' },
    { id: 3, title: 'Aide d\'urgence', category: 'urgence', emoji: '🆘', description: 'Crises humanitaires', fullDescription: 'Distribution alimentaire et médicale' },
    { id: 4, title: 'Eau potable', category: 'urgence', emoji: '💧', description: 'Puits et systèmes', fullDescription: 'Eau potable durable pour 20 communautés' }
]

export function appData() {
    return {
        mobileMenuOpen: false,
        chatOpen: false,
        missionFilter: 'all',
        missionPage: 1,
        missionItemsPerPage: 3,
        stats: { beneficiaires: 2500, projets: 45, partenaires: 12 },
        values: [
            { id: 1, name: 'Intégrité', description: 'Nous agissons avec honnêteté et transparence.' },
            { id: 2, name: 'Compassion', description: 'Chaque action guidée par l\'empathie.' },
            { id: 3, name: 'Autonomisation', description: 'Renforcer les capacités communautaires.' }
        ],
        async loadValues() {
            try {
                const data = await apiService.getValues();
                if (Array.isArray(data)) {
                    this.values = data;
                    return data;
                } else if (data.data && Array.isArray(data.data)) {
                    this.values = data.data;
                    return data.data;
                }
            } catch (error) {
                console.warn('Erreur chargement values API, fallback utilisé:', error);
            }
            return this.values;
        },
        aboutStats: [
            { id: 1, number: '14+', label: 'Années d\'expérience' },
            { id: 2, number: '2.5M+', label: 'Bénéficiaires' },
            { id: 3, number: '45+', label: 'Projets réalisés' },
            { id: 4, number: '12', label: 'Pays d\'opération' }
        ],
        chatMessages: [{ id: 1, sender: 'bot', text: 'Bonjour! Comment puis-je vous aider?' }],
        chatInput: '',
        faqs: [
            { id: 1, question: 'Comment soutenir vos projets?', answer: 'Donations, bénévolat, partenariats ou sensibilisation.' },
            { id: 2, question: 'Domaines d\'intervention?', answer: 'Santé, éducation, eau potable, assainissement, autonomisation économique.' },
            { id: 3, question: 'Où opère SCAAFI?', answer: 'En Afrique Centrale et Orientale, basé à Goma.' },
            { id: 4, question: 'Utilisation des dons?', answer: 'Au moins 85% aux programmes humanitaires.' },
            { id: 5, question: 'Bénévolat possible?', answer: 'Oui, bénévoles locaux et internationaux accueillis.' },
            { id: 6, question: 'Partenariats?', answer: 'Collaboration avec organisations gouvernementales, ONGs et entreprises.' }
        ],
        missions: fallbackMissions,
        scrollToSection(sectionId) {
            // Nettoyer l'ID (supprimer le # s'il existe)
            const cleanId = sectionId.replace('#', '');
            
            // Atteindre avec retry logic au cas où le DOM n'est pas prêt
            let attempts = 0;
            const maxAttempts = 5;
            
            const tryScroll = () => {
                const el = document.getElementById(cleanId);
                
                if (el) {
                    // Attendre un peu pour que le layout soit stable
                    requestAnimationFrame(() => {
                        el.scrollIntoView({ 
                            behavior: 'smooth',
                            block: 'start'
                        });
                        
                        // Ajouter un focus pour l'accessibilité
                        el.focus({ preventScroll: true });
                        
                        console.log(`✅ Scroll to section: ${cleanId}`);
                    });
                } else if (attempts < maxAttempts) {
                    // Réessayer si l'élément n'a pas été trouvé
                    attempts++;
                    setTimeout(tryScroll, 200);
                } else {
                    console.warn(`❌ Section non trouvée: ${cleanId}`);
                }
            };
            
            // Démarrer le scroll
            if (document.readyState === 'loading') {
                document.addEventListener('DOMContentLoaded', tryScroll, { once: true });
            } else {
                tryScroll();
            }
        },
        openChat() { this.chatOpen = true; },
        closeChat() { this.chatOpen = false; },
        getValues() { return this.values; },
        getAboutStats() { return this.aboutStats; },
        async getPartners() {
            try {
                const partners = await apiService.getPartners();
                return Array.isArray(partners) ? partners : [
                    { id: 1, name: 'WHO', logo: '🏥', description: 'Organisation Mondiale de la Santé' },
                    { id: 2, name: 'UNICEF', logo: '👶', description: 'Fonds des Nations Unies pour l\'Enfance' },
                    { id: 3, name: 'WFP', logo: '🍲', description: 'Programme Alimentaire Mondial' },
                    { id: 4, name: 'UNHCR', logo: '🛡️', description: 'Agence pour les Réfugiés' }
                ];
            } catch (error) {
                console.warn('Erreur chargement partenaires, fallback utilisé:', error);
                return [
                    { id: 1, name: 'WHO', logo: '🏥', description: 'Organisation Mondiale de la Santé' },
                    { id: 2, name: 'UNICEF', logo: '👶', description: 'Fonds des Nations Unies pour l\'Enfance' },
                    { id: 3, name: 'WFP', logo: '🍲', description: 'Programme Alimentaire Mondial' },
                    { id: 4, name: 'UNHCR', logo: '🛡️', description: 'Agence pour les Réfugiés' }
                ];
            }
        },
        async loadMissions() {
            try {
                const data = await apiService.getMissions();
                if (Array.isArray(data)) {
                    this.missions = data;
                    return data;
                }
            } catch (error) {
                console.warn('Erreur chargement missions API, fallback utilisé:', error);
                this.missions = fallbackMissions;
            }
            return this.missions;
        },
        getMissions() { return this.missions; },
        getPaginatedMissions() {
            const filtered = this.missionFilter === 'all' ? this.missions : this.missions.filter(m => m.category === this.missionFilter);
            const start = (this.missionPage - 1) * this.missionItemsPerPage;
            return filtered.slice(start, start + this.missionItemsPerPage);
        },
        getMissionsTotalPages() {
            const filtered = this.missionFilter === 'all' ? this.missions : this.missions.filter(m => m.category === this.missionFilter);
            return Math.ceil(filtered.length / this.missionItemsPerPage);
        },
        async sendChat() {
            if (!this.chatInput.trim()) return;
            
            // Ajouter le message utilisateur
            this.chatMessages.push({
                id: this.chatMessages.length + 1,
                sender: 'user',
                text: this.chatInput
            });
            
            const userMessage = this.chatInput;
            this.chatInput = '';
            
            // Attendre avant la réponse du bot
            await new Promise(resolve => setTimeout(resolve, 800));
            
            // Réponses d'IA simple
            const responses = {
                'bonjour': 'Bonjour! 👋 Bienvenue chez SCAAFI. Comment puis-je vous aider?',
                'donation': '💝 Pour faire un don, visitez notre page Donations ou contactez-nous directement.',
                'projets': '📑 SCAAFI travaille dans 45+ projets: santé, éducation, eau potable, et autonomisation économique.',
                'volontaire': '🤝 Oui! Nous accueillons des bénévoles locaux et internationaux. Envoyez-nous votre CV.',
                'adresse': '📍 Notre siège: Goma, République Démocratique du Congo.',
                'contact': '📞 Email: contact@scaafi.org | Tél: +243 700 000 000 | WhatsApp: +243 700 000 000'
            };
            
            // Chercher une réponse correspondante
            let botResponse = 'Merci pour votre question. Pour plus d\'informations précises, veuillez nous contacter directement.';
            const lowerMessage = userMessage.toLowerCase();
            
            for (const [key, response] of Object.entries(responses)) {
                if (lowerMessage.includes(key)) {
                    botResponse = response;
                    break;
                }
            }
            
            // Ajouter la réponse du bot
            this.chatMessages.push({
                id: this.chatMessages.length + 1,
                sender: 'bot',
                text: botResponse
            });
            
            // Auto-scroll vers le dernier message
            setTimeout(() => {
                const chatMessages = document.querySelector('[x-ref="chatMessages"]');
                if (chatMessages) chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 100);
        }
    };
}

export function contactFormComponent() {
    return {
        submitted: false,
        isLoading: false,
        formData: { firstName: '', lastName: '', email: '', phone: '', messageType: 'consultation', message: '' },
        sendOptions: [
            { value: 'email', label: 'Email' },
            { value: 'phone', label: 'Téléphone' },
            { value: 'whatsapp', label: 'WhatsApp' }
        ],
        async submitForm() {
            this.isLoading = true;
            // Préparer une copie du payload à envoyer vers l'API
            const payload = {
                firstName: this.formData.firstName,
                lastName: this.formData.lastName,
                email: this.formData.email,
                phone: this.formData.phone,
                messageType: this.formData.messageType,
                message: this.formData.message,
                preferredChannel: this.formData.sendVia || 'email'
            };

            try {
                // 1) Enregistrer dans la base via l'API
                const response = await apiService.submitContactForm(payload);
                console.log('Formulaire soumis avec succès:', response);

                // 2) Poster un message vers le canal choisi (notification interne/externe)
                try {
                    const channelMessage = {
                        channel: payload.preferredChannel,
                        text: `Nouveau contact: ${payload.firstName} ${payload.lastName} (${payload.email}, ${payload.phone})\nType: ${payload.messageType}\n\n${payload.message}`
                    };
                    await apiService.postChannelMessage(channelMessage);
                    console.log('Message posté sur le canal:', channelMessage.channel);
                } catch (chanErr) {
                    console.warn('Échec envoi message canal (non bloquant):', chanErr);
                }

                // Feedback utilisateur
                this.submitted = true;
                this.formData = { firstName: '', lastName: '', email: '', phone: '', messageType: 'consultation', message: '' };
                setTimeout(() => { this.submitted = false; }, 4000);
            } catch (error) {
                console.error('Erreur lors de l\'envoi:', error);
                // Tenter d'envoyer au canal même si l'enregistrement a échoué
                try {
                    const channelMessage = {
                        channel: this.formData.sendVia || 'email',
                        text: `Tentative d'envoi échouée mais message utilisateur: ${this.formData.firstName} ${this.formData.lastName} (${this.formData.email}, ${this.formData.phone})\nType: ${this.formData.messageType}\n\n${this.formData.message}`
                    };
                    await apiService.postChannelMessage(channelMessage);
                    console.log('Message posté sur le canal après échec d\'enregistrement:', channelMessage.channel);
                } catch (chanErr) {
                    console.warn('Échec envoi message canal après erreur:', chanErr);
                }

                // Afficher feedback minimal à l'utilisateur
                this.submitted = true;
                this.formData = { firstName: '', lastName: '', email: '', phone: '', messageType: 'consultation', message: '' };
                setTimeout(() => { this.submitted = false; }, 4000);
            } finally {
                this.isLoading = false;
            }
        }
    };
}

export function contactInformationComponent() {
    return {
        contactInfo: {
            phone: '+243 700 000 000',
            email: 'contact@scaafi.org',
            address: 'Goma, République Démocratique du Congo',
            hours: 'Lun - Ven: 8:00 - 17:00 (UTC+2)'
        },
        callPhone() { window.location.href = 'tel:+243700000000'; },
        sendEmail() { window.location.href = 'mailto:contact@scaafi.org'; },
        openMap() { window.open('https://maps.google.com/?q=Goma,+DRC', '_blank'); },
        openWhatsapp() { window.open('https://wa.me/243700000000', '_blank'); }
    };
}

export function testimonialsCarousel() {
    return {
        currentIndex: 0,
        testimonials: [
            { name: 'Marie Dupont', role: 'Enseignante', text: 'Grâce à SCAAFI, 50 enfants accèdent à l\'éducation.' },
            
        ],
        maxSlides: [1, 2, 3],
        slidePercentage: 100,
        get slideWidthClass() { return 'w-full md:w-1/2 lg:w-1/3'; },
        async loadTestimonials() {
            try {
                const data = await apiService.getTestimonials();
                if (Array.isArray(data)) {
                    this.testimonials = data;
                    return data;
                }
            } catch (error) {
                console.warn('Erreur chargement testimonials API, fallback utilisé:', error);
            }
            return this.testimonials;
        },
        nextSlide() { this.currentIndex = (this.currentIndex + 1) % this.testimonials.length; },
        prevSlide() { this.currentIndex = (this.currentIndex - 1 + this.testimonials.length) % this.testimonials.length; }
    };
}

export function initPartnersSlider() {
    return { autoplay: true, duration: 10000 };
}

// Articles Data Component
export function articleData() {
    return {
        currentFilter: 'all',
        currentPage: 1,
        itemsPerPage: 6,
        articles: [],
        isLoading: false,
        async loadArticles() {
            this.isLoading = true;
            try {
                const data = await apiService.getArticles({ filter: this.currentFilter });
                if (Array.isArray(data)) {
                    this.articles = data;
                } else if (data.data && Array.isArray(data.data)) {
                    this.articles = data.data;
                }
            } catch (error) {
                console.warn('Erreur chargement articles API:', error);
                // Articles locaux de fallback
                this.articles = [
                    { 
                        id: 1, 
                        title: 'Santé maternelle et infantile', 
                        category: 'sante', 
                        emoji: '🏥',
                        description: 'Services maternels améliorés',
                        fullDescription: 'Santé maternelle et infantile dans 15 villages - Programme complet de suivi médical',
                        location: 'Goma, RDC',
                        content: 'Notre programme de santé maternelle a permis à 5000+ femmes d\'avoir accès à des services médicaux de qualité...'
                    }
                ];
            } finally {
                this.isLoading = false;
            }
        },
        getPaginatedArticles() {
            const filtered = this.currentFilter === 'all' 
                ? this.articles 
                : this.articles.filter(a => a.category === this.currentFilter);
            const start = (this.currentPage - 1) * this.itemsPerPage;
            return filtered.slice(start, start + this.itemsPerPage);
        },
        getTotalPages() {
            const filtered = this.currentFilter === 'all' 
                ? this.articles 
                : this.articles.filter(a => a.category === this.currentFilter);
            return Math.ceil(filtered.length / this.itemsPerPage);
        },
        init() {
            this.loadArticles();
        }
    };
}

// Article Detail Component
export function articleDetailData() {
    return {
        article: null,
        categoryFilter: 'all',
        allArticles: [],
        isLoading: false,
        async loadArticleById(id) {
            this.isLoading = true;
            try {
                const data = await apiService.getArticleById(id);
                if (data && typeof data === 'object') {
                    this.article = data.data || data;
                } else {
                    throw new Error('Données invalides');
                }
            } catch (error) {
                console.warn(`Erreur chargement article ${id}:`, error);
                // Fallback: utiliser les données locales
                this.article = this.allArticles.find(a => a.id === id) || this.allArticles[0] || {
                    id: 1,
                    title: 'Article non trouvé',
                    description: 'Désolé, cet article n\'existe pas.',
                    fullDescription: '',
                    category: 'general',
                    emoji: '❌'
                };
            } finally {
                this.isLoading = false;
            }
        },
        async loadAllArticles() {
            try {
                const data = await apiService.getArticles();
                if (Array.isArray(data)) {
                    this.allArticles = data;
                } else if (data.data && Array.isArray(data.data)) {
                    this.allArticles = data.data;
                }
            } catch (error) {
                console.warn('Erreur chargement articles:', error);
                // Articles de fallback
                this.allArticles = [
                    { 
                        id: 1, 
                        title: 'Santé maternelle et infantile', 
                        category: 'sante', 
                        emoji: '🏥',
                        description: 'Services maternels améliorés',
                        fullDescription: 'Santé maternelle et infantile dans 15 villages - Programme complet de suivi médical',
                        location: 'Goma, RDC',
                        beneficiaries: '5000+',
                        content: 'Notre programme de santé maternelle a permis à 5000+ femmes d\'avoir accès à des services médicaux de qualité...'
                    }
                ];
            }
        },
        init() {
            const params = new URLSearchParams(window.location.search);
            const articleId = parseInt(params.get('id')) || 1;
            this.loadAllArticles().then(() => this.loadArticleById(articleId));
        },
        getRelatedArticles() {
            if (!this.article) return [];
            return this.allArticles.filter(a => a.id !== this.article.id).slice(0, 3);
        }
    };
}

// Router - Charge les pages dynamiquement selon les paramètres d'URL
async function router() {
    const params = new URLSearchParams(window.location.search);
    const page = params.get('page') || 'home';
    const pageContent = document.getElementById('page-content');
    
    if (!pageContent) return;
    
    let pagePath = '';
    switch(page) {
        case 'articles':
            pagePath = '/pages/articles.html';
            break;
        case 'article-detail':
            pagePath = '/pages/article-detail.html';
            break;
        case 'article':
            pagePath = '/pages/article-detail.html';
            break;
        case 'propose-service':
            pagePath = '/pages/propose-service.html';
            break;
        case 'home':
        default:
            pagePath = '/pages/home.html';
    }
    
    try {
        const response = await fetch(pagePath);
        if (response.ok) {
            const html = await response.text();
            pageContent.innerHTML = html;
            // Ré-initialiser Alpine après injection du HTML
            const Alpine = window.Alpine;
            if (Alpine && Alpine.flushAndStopDeferringMacros) {
                await Alpine.flushAndStopDeferringMacros();
            }
            // Scroll au haut après chargement
            window.scrollTo(0, 0);
        } else {
            pageContent.innerHTML = '<div class="p-8 text-center text-red-600"><p>Page non trouvée</p></div>';
        }
    } catch (error) {
        console.error('Erreur chargement page:', error);
        pageContent.innerHTML = '<div class="p-8 text-center text-red-600"><p>Erreur lors du chargement</p></div>';
    }
}

// Propose Service Component
export function proposeServiceComponent() {
    return {
        submitted: false,
        isLoading: false,
        categories: [
            { id: 1, name: 'Santé', value: 'sante', emoji: '🏥', description: 'Services médicaux, infirmerie, consultation' },
            { id: 2, name: 'Éducation', value: 'education', emoji: '📚', description: 'Enseignement, formation, tutorat' },
            { id: 3, name: 'Aide d\'Urgence', value: 'urgence', emoji: '🆘', description: 'Relief humanitaire, support d\'urgence' },
            { id: 4, name: 'Eau & Assainissement', value: 'eau', emoji: '💧', description: 'Eau potable, hygiène, assainissement' },
            { id: 5, name: 'Autonomisation Économique', value: 'economique', emoji: '💼', description: 'Formation professionnelle, microfinance' },
            { id: 6, name: 'Agriculture', value: 'agriculture', emoji: '🌾', description: 'Techniques agricoles, élevage' },
        ],
        formData: {
            firstName: '',
            lastName: '',
            email: '',
            phone: '',
            category: '',
            message: ''
        },
        async submitForm() {
            this.isLoading = true;
            try {
                const response = await apiService.submitServiceProposal(this.formData);
                console.log('Service proposal submitted successfully:', response);
                
                this.submitted = true;
                this.formData = {
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    category: '',
                    message: ''
                };
                setTimeout(() => { this.submitted = false; }, 4000);
            } catch (error) {
                console.error('Erreur lors de l\'envoi:', error);
                // Fallback: afficher un message simulé
                this.submitted = true;
                this.formData = {
                    firstName: '',
                    lastName: '',
                    email: '',
                    phone: '',
                    category: '',
                    message: ''
                };
                setTimeout(() => { this.submitted = false; }, 4000);
            } finally {
                this.isLoading = false;
            }
        },
        init() {
            // Initialize component if needed
        }
    };
}

// Charger la page au démarrage
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', router);
} else {
    router();
}

// Écouter les changements d'URL (boutons back/forward du navigateur)
window.addEventListener('popstate', router);

// Intercepter les clics sur les liens internes pour utiliser le routeur
document.addEventListener('click', (e) => {
    const link = e.target.closest('a[href*="?page="]');
    if (link && link.href.includes('?page=')) {
        e.preventDefault();
        const url = new URL(link.href);
        window.history.pushState({}, '', url);
        router();
    }
});

console.log('✅ App chargée avec routage');
