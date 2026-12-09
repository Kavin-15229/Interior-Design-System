/**
 * StudioCraft Admin - Core System Configuration & Shared Utilities
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 * Complete Theme Engine (Light / Dark) & SaaS Workspace Controls
 */

(function initInnovaData() {
    // 1. Preserve Admin Profile session for navigation layout continuity
    if (!localStorage.getItem('adminProfile')) {
        const defaultAdmin = {
            name: "Kavin",
            email: "kavin@innova.com",
            phone: "+91 98765 43210",
            username: "admin",
            password: "password",
            role: "Principal Designer",
            avatar: "interior home pic.jpeg"
        };
        localStorage.setItem('adminProfile', JSON.stringify(defaultAdmin));
    }

    // 2. Clear out obsolete local browser storage seed silos
    localStorage.removeItem('clients');
    localStorage.removeItem('projects');
    localStorage.removeItem('billingTransactions');

    // 3. Initialize theme immediately before first paint if not already set
    const savedTheme = localStorage.getItem('studio_theme');
    const systemDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemDark ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', initialTheme);
})();

// 4. Centralized Backend API Environment Mappings
const API_BASE_URL = "/api";

const API_ENDPOINTS = {
    clients: `${API_BASE_URL}/clients`,
    projects: `${API_BASE_URL}/projects`,
    payments: `${API_BASE_URL}/payments`
};

// 5. Global In-Memory Cross-Reference Translation Engine
async function fetchAndStitchData() {
    try {
        const [clientsRes, projectsRes] = await Promise.all([
            fetch(API_ENDPOINTS.clients),
            fetch(API_ENDPOINTS.projects)
        ]);

        if (!clientsRes.ok || !projectsRes.ok) {
            throw new Error("Unable to read application collections from Java engine");
        }

        const clients = await clientsRes.json();
        const projects = await projectsRes.json();

        // Convert clients array to map index dictionary for instant access
        const clientMap = {};
        clients.forEach(c => {
            if (c.id) clientMap[c.id] = c;
            if (c.clientId) clientMap[c.clientId] = c;
        });

        return { clients, projects, clientMap };
    } catch (err) {
        console.error("[Sync Interrupted] Global pipeline stitching error:", err);
        return { clients: [], projects: [], clientMap: {} };
    }
}

// 6. Luxury Toast Notification System
function showStudioToast(title, message, type = 'info') {
    let container = document.querySelector('.atelier-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'atelier-toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `atelier-toast toast-${type}`;
    
    let icon = '✦';
    if (type === 'success') icon = '✓';
    if (type === 'error') icon = '✕';
    if (type === 'warning') icon = '⚠';

    toast.innerHTML = `
        <div class="atelier-toast-icon">${icon}</div>
        <div class="atelier-toast-body">
            <div class="atelier-toast-title">${title}</div>
            <div class="atelier-toast-desc">${message}</div>
        </div>
    `;

    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add('show');
    });

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 400);
    }, 4200);
}

// 7. Theme Management Engine
function initThemeEngine() {
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    updateThemeToggleUI(currentTheme);

    // Bind all theme toggle buttons across the document
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.preventDefault();
            const active = document.documentElement.getAttribute('data-theme') || 'light';
            const nextTheme = active === 'dark' ? 'light' : 'dark';

            // Add smooth transition class temporarily
            document.documentElement.classList.add('theme-transitioning');
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem('studio_theme', nextTheme);

            updateThemeToggleUI(nextTheme);

            setTimeout(() => {
                document.documentElement.classList.remove('theme-transitioning');
            }, 300);

            showStudioToast("Appearance", `Switched to ${nextTheme === 'dark' ? 'Dark' : 'Light'} Mode`, "info");
        });
    });

    // Listen to OS theme changes if user hasn't explicitly set a preference
    if (window.matchMedia) {
        window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
            if (!localStorage.getItem('studio_theme')) {
                const systemTheme = e.matches ? 'dark' : 'light';
                document.documentElement.setAttribute('data-theme', systemTheme);
                updateThemeToggleUI(systemTheme);
            }
        });
    }
}

function updateThemeToggleUI(theme) {
    const toggleBtns = document.querySelectorAll('.theme-toggle-btn');
    const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode';
    toggleBtns.forEach(btn => {
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
    });
}

// 8. Workspace UI Synchronization & Navigation Setup
document.addEventListener("DOMContentLoaded", function() {
    // Initialize Theme Controls
    initThemeEngine();

    // Sync sidebar admin profile
    const adminProfile = JSON.parse(localStorage.getItem('adminProfile'));
    if (adminProfile) {
        const adminNameEls = document.querySelectorAll('.sidebar-user-name, #sidebarAdminName');
        adminNameEls.forEach(el => el.textContent = adminProfile.name || "Principal Designer");
        
        const adminRoleEls = document.querySelectorAll('.sidebar-user-role, #sidebarAdminRole');
        adminRoleEls.forEach(el => el.textContent = adminProfile.role || "Principal Designer");
    }

    // Set contextual real-time dates
    const dateEls = document.querySelectorAll('.top-meta-date, #currentDateSpan');
    if (dateEls.length > 0) {
        const now = new Date();
        const formatted = now.toLocaleDateString('en-US', { 
            weekday: 'short', 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
        dateEls.forEach(el => el.textContent = formatted);
    }

    // Mobile Sidebar Drawer Toggle
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const sidebar = document.querySelector('.sidebar');
    let backdrop = document.querySelector('.sidebar-backdrop');

    if (!backdrop && sidebar) {
        backdrop = document.createElement('div');
        backdrop.className = 'sidebar-backdrop';
        document.body.appendChild(backdrop);
    }

    if (mobileBtn && sidebar) {
        mobileBtn.addEventListener('click', function() {
            sidebar.classList.toggle('open');
            if (backdrop) backdrop.classList.toggle('active');
        });
    }

    if (backdrop && sidebar) {
        backdrop.addEventListener('click', function() {
            sidebar.classList.remove('open');
            backdrop.classList.remove('active');
        });
    }

    // Universal Exit Workspace Confirmation
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm("Are you sure you want to sign out and exit the StudioCraft workspace?")) {
                localStorage.removeItem('currentAdminSession');
                window.location.href = "index.html";
            }
        });
    }
});
