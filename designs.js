/**
 * StudioCraft Admin - Design Concepts Catalog Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    // 1. Updated interior template collections using real high-definition design image paths
    const interiorThemes = [
        {
            id: "THM-LIV",
            title: "Royal Living Room",
            category: "residential",
            badge: "Residential Lounge",
            description: "Minimalist spatial structures optimized with premium oak accents, functional hidden storage fixtures, and elegant ambient cove lighting configurations.",
            basePrice: 350000,
            imageUrl: "Living Room.jpg"
        },
        {
            id: "THM-KIT",
            title: "Modern Modular Kitchen",
            category: "culinary",
            badge: "Culinary Suite",
            description: "Sleek handle-less acrylic profile drawer banks integrated smoothly alongside scratch-resistant quartz counter slabs and soft-close hydraulic hinges.",
            basePrice: 320000,
            imageUrl: "Euro-Modular  Modern Kitchen.jpg"
        },
        {
            id: "THM-BED",
            title: "Luxury Contemporary Bedroom",
            category: "bedroom",
            badge: "Master Suite",
            description: "Plush velvet fabric-padded custom bedhead design arrays paired elegantly with dynamic dual-side smoked veneer wardrobe layouts.",
            basePrice: 280000,
            imageUrl: "Master Bedroom.jpg"
        },
        {
            id: "THM-OFF",
            title: "Corporate Office Studio",
            category: "commercial",
            badge: "Executive Commercial",
            description: "Productivity-driven workspace solutions featuring integrated desk wiring pathways, soundproof partition boards, and modular book cabinetry.",
            basePrice: 450000,
            imageUrl: "Private Coorporate Office.png"
        }
    ];

    const catalogContainer = document.getElementById('designCatalogContainer');
    let currentFilter = 'all';

    displayCatalog(interiorThemes);
    setupFilterTabs();

    // 2. Render functional catalog markup cards
    function displayCatalog(themes) {
        if (!catalogContainer) return;
        catalogContainer.innerHTML = "";

        const filtered = currentFilter === 'all' 
            ? themes 
            : themes.filter(t => t.category === currentFilter);

        filtered.forEach(theme => {
            const card = document.createElement('div');
            card.className = "design-theme-card";

            card.innerHTML = `
                <div class="card-media-wrapper">
                    <img src="${theme.imageUrl}" alt="${escapeHtml(theme.title)}" loading="lazy">
                    <span class="badge badge-planning" style="position: absolute; top: 14px; left: 14px; background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(4px);">${escapeHtml(theme.badge)}</span>
                </div>
                <div class="theme-content">
                    <h3>${escapeHtml(theme.title)}</h3>
                    <p>${escapeHtml(theme.description)}</p>
                    <div class="theme-price-tag">
                        <span>₹${theme.basePrice.toLocaleString('en-IN')}</span>
                        <span style="font-size: 0.76rem; color: var(--warm-grey-400); font-family: var(--font-sans); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Base Package</span>
                    </div>
                    <button class="btn btn-select-theme" data-id="${theme.id}">
                        Explore Design Specifications &rarr;
                    </button>
                </div>
            `;
            catalogContainer.appendChild(card);
        });

        // 3. Setup interaction routing listeners
        document.querySelectorAll('.btn-select-theme').forEach(btn => {
            btn.addEventListener('click', function() {
                const themeId = this.getAttribute('data-id');
                window.location.href = `design-detail.html?id=${themeId}`;
            });
        });
    }

    // Filter tabs listener
    function setupFilterTabs() {
        const filterBtns = document.querySelectorAll('.filter-tab');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                filterBtns.forEach(b => {
                    b.classList.remove('btn-primary', 'active');
                    b.classList.add('btn-secondary');
                });
                this.classList.remove('btn-secondary');
                this.classList.add('btn-primary', 'active');
                currentFilter = this.getAttribute('data-filter');
                displayCatalog(interiorThemes);
            });
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
