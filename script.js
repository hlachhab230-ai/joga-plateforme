// Base de données complète des terrains de Rabat et Salé
const terrainsData = [
    // --- RABAT ---
    {
        id: 'r1',
        city: 'Rabat',
        name: 'Complexe Sportif Hay El Fath',
        sport: 'Football',
        type: '5v5',
        price: 'Gratuit',
        location: 'Hay El Fath, Rabat',
        features: ['Gazon Synthétique', 'Éclairage Nuit', 'Accès Public'],
        rating: 4.5,
        image: 'football_pitch.png'
    },
    {
        id: 'r2',
        city: 'Rabat',
        name: 'Sahara Padel Club',
        sport: 'Padel',
        type: 'Double',
        price: '300 DHS / H',
        location: 'Hay Ryad, Rabat',
        features: ['Premium', 'Vestiaires VIP', 'Cafétéria', 'Parking'],
        rating: 4.9,
        image: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&q=80'
    },
    {
        id: 'r3',
        city: 'Rabat',
        name: 'Océan Street Courts',
        sport: 'Basketball',
        type: '3v3',
        price: 'Gratuit',
        location: 'Corniche de Rabat',
        features: ['Plein Air', 'Vue sur Mer', 'Accès 24/7'],
        rating: 4.8,
        image: 'basketball_court.png'
    },
    {
        id: 'r4',
        city: 'Rabat',
        name: 'Green Park Football',
        sport: 'Football',
        type: '7v7',
        price: '400 DHS / H',
        location: 'Route de Zaers, Rabat',
        features: ['Gazon 5 Étoiles', 'Match Filmé', 'Douches'],
        rating: 4.7,
        image: 'football_pitch.png'
    },
    {
        id: 'r5',
        city: 'Rabat',
        name: 'Salle Omnisports Ibn Yassine',
        sport: 'Multisport',
        type: 'Indoor',
        price: 'Abonnement',
        location: 'Agdal, Rabat',
        features: ['Parquet', 'Gradins', 'Accès PMR', 'Climatisation'],
        rating: 4.6,
        image: 'https://images.unsplash.com/photo-1505666287802-931dc83948e9?auto=format&fit=crop&q=80'
    },
    // --- SALÉ ---
    {
        id: 's1',
        city: 'Salé',
        name: 'Marina Bouregreg Padel',
        sport: 'Padel',
        type: 'Double',
        price: '250 DHS / H',
        location: 'Marina, Salé',
        features: ['Vue sur la Tour Hassan', 'Éclairage LED', 'Pro Shop'],
        rating: 4.8,
        image: 'https://images.unsplash.com/photo-1622325988583-0bd12df08ce4?auto=format&fit=crop&q=80'
    },
    {
        id: 's2',
        city: 'Salé',
        name: 'Centre Sportif Sala Al Jadida',
        sport: 'Football',
        type: '11v11',
        price: '500 DHS / Match',
        location: 'Sala Al Jadida',
        features: ['Grand Terrain', 'Arbitrage optionnel', 'Vestiaires'],
        rating: 4.4,
        image: 'football_pitch.png'
    },
    {
        id: 's3',
        city: 'Salé',
        name: 'Terrains Bettana',
        sport: 'Basketball',
        type: 'Plein Air',
        price: 'Gratuit',
        location: 'Quartier Bettana, Salé',
        features: ['Récemment rénové', 'Point d\'Eau', 'Éclairage public'],
        rating: 4.2,
        image: 'basketball_court.png'
    },
    {
        id: 's4',
        city: 'Salé',
        name: 'Complexe Sportif de Salé',
        sport: 'Multisport',
        type: 'Indoor / Outdoor',
        price: 'Sur Réservation',
        location: 'Centre Ville, Salé',
        features: ['Piste Athlétisme', 'Terrain Foot', 'Salle Basket'],
        rating: 4.5,
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&q=80'
    }
];

// Moteur de rendu des cartes
function renderTerrains(filterCity = 'All', filterSport = 'All', searchQuery = '') {
    const grid = document.getElementById('terrains-grid');
    if (!grid) return;

    grid.innerHTML = '';

    const filtered = terrainsData.filter(t => {
        const matchCity = filterCity === 'All' || t.city === filterCity;
        const matchSport = filterSport === 'All' || t.sport === filterSport;
        const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            t.location.toLowerCase().includes(searchQuery.toLowerCase());
        return matchCity && matchSport && matchSearch;
    });

    if (filtered.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-dim);">
            <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: var(--glass-border);"></i>
            <h3>Aucun terrain trouvé</h3>
            <p>Essayez de modifier vos filtres.</p>
        </div>`;
        return;
    }

    filtered.forEach((t, index) => {
        const featuresHtml = t.features.map(f => `<span class="feature-tag"><i class="fas fa-check"></i> ${f}</span>`).join('');
        
        let sportColor = 'var(--primary)';
        if(t.sport === 'Basketball') sportColor = 'var(--accent)';
        if(t.sport === 'Padel') sportColor = 'var(--secondary)';
        if(t.sport === 'Multisport') sportColor = '#f59e0b';

        const delay = (index * 0.1).toFixed(1);

        const card = document.createElement('div');
        card.className = 'terrain-card';
        card.style.animationDelay = `${delay}s`;
        card.innerHTML = `
            <div class="card-visual" style="background-image: url('${t.image}')">
                <div class="card-badge" style="background: ${sportColor};">${t.sport}</div>
                <div class="card-city-badge">${t.city}</div>
            </div>
            <div class="card-body">
                <div class="card-header">
                    <h3>${t.name}</h3>
                    <div class="rating"><i class="fas fa-star"></i> ${t.rating}</div>
                </div>
                <p class="location"><i class="fas fa-map-marker-alt"></i> ${t.location}</p>
                <div class="features-list">
                    ${featuresHtml}
                </div>
                <div class="card-footer">
                    <div class="price-tag">${t.price}</div>
                    <button class="btn-res" style="border-color: ${sportColor}; color: ${sportColor};">
                        <i class="fas fa-calendar-alt"></i> Réserver
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

// Initialisation de l'App
document.addEventListener('DOMContentLoaded', () => {
    // Rendu initial
    renderTerrains();

    // Filtres Villes
    const cityBtns = document.querySelectorAll('.filter-city');
    cityBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            cityBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateFilters();
        });
    });

    // Filtres Sports
    const sportBtns = document.querySelectorAll('.filter-sport');
    sportBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            sportBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            updateFilters();
        });
    });

    // Barre de recherche
    const searchInput = document.getElementById('app-search');
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            updateFilters();
        });
    }

    function updateFilters() {
        const city = document.querySelector('.filter-city.active').dataset.city;
        const sport = document.querySelector('.filter-sport.active').dataset.sport;
        const query = document.getElementById('app-search').value;
        renderTerrains(city, sport, query);
    }

    // --- AI Assistant Logic (Géré pour Traductions) ---
    const aiToggle = document.getElementById('ai-toggle');
    const aiChat = document.getElementById('ai-chat-window');
    const aiClose = document.getElementById('ai-close');
    const aiSend = document.getElementById('ai-send-btn');
    const aiInput = document.getElementById('ai-msg-input');
    const aiBody = document.getElementById('ai-body');

    if (aiToggle && aiChat && aiClose) {
        aiToggle.addEventListener('click', () => aiChat.classList.add('open'));
        aiClose.addEventListener('click', () => aiChat.classList.remove('open'));
    }

    // Interaction 'Réserver' des cartes terrains
    const gridEl = document.getElementById('terrains-grid');
    if (gridEl) {
        gridEl.addEventListener('click', (e) => {
            if (e.target.closest('.btn-res')) {
                alert("Redirection vers la passerelle de paiement sécurisée Joga pour finaliser la réservation.");
            }
        });
    }

    if (aiSend && aiInput && aiBody) {
        const sendMsg = () => {
            const text = aiInput.value.trim();
            if (!text) return;

            const uMsg = document.createElement('div');
            uMsg.className = 'ai-msg user';
            uMsg.textContent = text;
            aiBody.appendChild(uMsg);
            aiInput.value = '';
            aiBody.scrollTop = aiBody.scrollHeight;

            const typingMsg = document.createElement('div');
            typingMsg.className = 'ai-msg bot';
            typingMsg.textContent = '...';
            aiBody.appendChild(typingMsg);
            aiBody.scrollTop = aiBody.scrollHeight;

            setTimeout(() => {
                aiBody.removeChild(typingMsg);
                const bMsg = document.createElement('div');
                bMsg.className = 'ai-msg bot';
                
                const lowerText = text.toLowerCase();
                let translated = false;

                if (lowerText.includes('anglais') || lowerText.includes('english')) {
                    if(typeof changeLanguage === 'function') changeLanguage('en');
                    bMsg.innerHTML = "Platform translated to English! Searching for fields in Rabat or Salé?";
                    translated = true;
                } else if (lowerText.includes('arabe') || lowerText.includes('arabic')) {
                    if(typeof changeLanguage === 'function') changeLanguage('ar');
                    bMsg.innerHTML = "تم الترجمة! هل تبحث عن ملاعب في الرباط أم سلا؟";
                    translated = true;
                } else if (lowerText.includes('français') || lowerText.includes('french')) {
                    if(typeof changeLanguage === 'function') changeLanguage('fr');
                    bMsg.innerHTML = "Plateforme traduite en Français. Cherchez-vous à Rabat ou Salé ?";
                    translated = true;
                }

                if (!translated) {
                    if (lowerText.includes('rabat')) {
                        document.querySelector('.filter-city[data-city="Rabat"]').click();
                        bMsg.innerHTML = "J'ai filtré la liste pour afficher tous les terrains disponibles à Rabat !";
                    } else if (lowerText.includes('salé') || lowerText.includes('sale')) {
                        document.querySelector('.filter-city[data-city="Salé"]').click();
                        bMsg.innerHTML = "Voici tous les terrains exceptionnels disponibles à Salé !";
                    } else {
                        bMsg.innerHTML = "Je suis l'assistant Joga. Je peux filtrer les villes (dites 'Voir Salé'), traduire le site, ou vous orienter !";
                    }
                }

                aiBody.appendChild(bMsg);
                aiBody.scrollTop = aiBody.scrollHeight;
            }, 600);
        };

        aiSend.addEventListener('click', sendMsg);
        aiInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') sendMsg();
        });
    }
});
