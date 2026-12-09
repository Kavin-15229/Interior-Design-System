/**
 * StudioCraft Admin - Design Detail Specification Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    // 1. Technical specification dictionary matching catalog assets exactly
    const designDatabase = {
        "THM-LIV": {
            title: "Royal Living Room",
            price: 350000,
            imageUrl: "Living Room(inside).png",
            desc: "A spacious layout concept meticulously engineered to prioritize clean geometry, natural illumination profiles, and warm textures. This package provides open floor styling configurations that maximize comfort while maintaining high architectural utility.",
            features: [
                { name: "Premium Timber Wall Panels", spec: "FSC-certified white oak slat arrays offering noise-dampening acoustic features." },
                { name: "Recessed Ambient Lighting", spec: "App-controlled dimmable warm LED strips hidden within multi-layered drop ceilings." },
                { name: "Bespoke Entertainment Hub", spec: "Floating matte charcoal quartz backboards with integrated flush wire pathways." },
                { name: "High-Traffic Flooring", spec: "Premium scratch-resistant matte engineered wooden parquet flooring tiles." }
            ]
        },
        "THM-KIT": {
            title: "Modern Modular Kitchen",
            price: 320000,
            imageUrl: "Kitchen(inside).png",
            desc: "An ergonomic culinary cooking laboratory optimized for fast workflows and high hardware durability. This setup builds micro-topography layouts that perfectly isolate storage compartments from heating zones safely.",
            features: [
                { name: "Acrylic Handle-less Cabinetry", spec: "Anti-fingerprint, high-gloss soft-closing hydraulic drawer banks." },
                { name: "Stain-Proof Work Slabs", spec: "15mm seamless solid white quartz stone counters resistant to cooking acids." },
                { name: "Smart Appliance Framework", spec: "Pre-aligned cutout slots matching standard modular ovens, hobs, and chimneys." },
                { name: "Pantry Organizers", spec: "Pull-out stainless steel multi-tiered baskets and vertical spice storage towers." }
            ]
        },
        "THM-BED": {
            title: "Luxury Contemporary Bedroom",
            price: 280000,
            imageUrl: "Bedroom(inside).png",
            desc: "A sanctuary-focused concept layout balancing dark velvet texturing modules against subtle metallic trim highlights. Designed to optimize visual calm while offering massive storage volumes.",
            features: [
                { name: "Velvet Padded Headboard", spec: "Custom wall-mounted deep button cushion backing upholstered in royal plush weave." },
                { name: "Veneer Sliding Wardrobes", spec: "Floor-to-ceiling dynamic storage compartments with smooth-glide smoke glass sheets." },
                { name: "Integrated Bedside Tables", spec: "Floating veneer side decks paired with micro USB power port setups." },
                { name: "Hidden Valuables Safe", spec: "Heavy steel structural locking locker hidden within interior drawer cabinets." }
            ]
        },
        "THM-OFF": {
            title: "Corporate Office Studio",
            price: 450000,
            imageUrl: "Private office(inside).png",
            desc: "A performance-driven environment focused on deep-work isolation, comprehensive cable routing management, and high functional durability parameters.",
            features: [
                { name: "Soundproof Partition Slabs", spec: "Fabric insulated perimeter isolation modules blocking out ambient background noise." },
                { name: "Continuous Power Grid", spec: "Flush desk-mounted wire trunking channels hiding all clutter cords cleanly." },
                { name: "Modular Library Framework", spec: "Adjustable-tier laminate display cabinets anchored to structural walls safely." },
                { name: "Executive Comfort Desk", spec: "Spacious L-shaped matte walnut laminate table tops equipped with soft edges." }
            ]
        }
    };

    // 2. Identify incoming parameter ID (e.g., design-detail.html?id=THM-KIT)
    const urlParams = new URLSearchParams(window.location.search);
    const selectedId = urlParams.get('id') || "THM-LIV";

    const data = designDatabase[selectedId] || designDatabase["THM-LIV"];

    if (data) {
        // 3. Populate target DOM layout components
        const imgEl = document.getElementById('showcaseImage');
        const titleEl = document.getElementById('showcaseTitle');
        const codeEl = document.getElementById('showcaseCode');
        const priceEl = document.getElementById('showcasePrice');
        const descEl = document.getElementById('showcaseDesc');

        if (imgEl) {
            imgEl.src = data.imageUrl;
            imgEl.alt = data.title;
        }
        if (titleEl) titleEl.innerText = data.title;
        if (codeEl) codeEl.innerText = `Package Code: ${selectedId}`;
        if (priceEl) priceEl.innerText = "₹" + data.price.toLocaleString('en-IN');
        if (descEl) descEl.innerText = data.desc;

        // 4. Render material features loop blocks
        const featuresGrid = document.getElementById('showcaseFeaturesGrid');
        if (featuresGrid) {
            featuresGrid.innerHTML = "";
            data.features.forEach(feat => {
                const item = document.createElement('div');
                item.className = "feature-item-box";
                item.innerHTML = `
                    <h4>✦ ${escapeHtml(feat.name)}</h4>
                    <p>${escapeHtml(feat.spec)}</p>
                `;
                featuresGrid.appendChild(item);
            });
        }

        // Check if this theme is currently active in localStorage
        const currentlyLocked = JSON.parse(localStorage.getItem('selectedThemeBudget'));
        const lockBtn = document.getElementById('lockConceptBtn');
        if (lockBtn && currentlyLocked && currentlyLocked.id === selectedId) {
            lockBtn.innerText = "✓ Concept Package Locked and Selected";
            lockBtn.classList.remove('btn-primary');
            lockBtn.classList.add('btn-olive');
        }

        // 5. Connect selection confirmation down to calculator cache keys
        if (lockBtn) {
            lockBtn.addEventListener('click', function() {
                localStorage.setItem('selectedThemeBudget', JSON.stringify({ 
                    id: selectedId, 
                    title: data.title, 
                    cost: data.price 
                }));
                this.innerText = "✓ Concept Package Locked and Selected";
                this.classList.remove('btn-primary');
                this.classList.add('btn-olive');

                if (typeof showStudioToast === 'function') {
                    showStudioToast("Concept Confirmed", `"${data.title}" secured. Transferred to Budget Calculator!`, "success");
                } else {
                    alert(`"${data.title}" has been successfully locked!\nValues transferred down directly to your Budget Calculator context layer.`);
                }
            });
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
