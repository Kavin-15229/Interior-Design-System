/**
 * Atelier Craft & Innova Interiors - Authentication Controller
 * Workspace Security & Designer Profile Credentials
 */

// Grab registered business profile from local storage or assign default admin credentials
let adminProfile = JSON.parse(localStorage.getItem('adminProfile')) || {
    name: "Kavin",
    email: "kavin@innova.com",
    phone: "+91 98765 43210",
    username: "admin",
    password: "password",
    role: "Principal Designer"
};

// --- REGISTRATION LOGIC ---
const registerForm = document.getElementById('registerForm');
if (registerForm) {
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('regName').value.trim();
        const email = document.getElementById('regEmail').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const username = document.getElementById('regUsername').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirmPassword = document.getElementById('regConfirmPassword').value;

        if (password !== confirmPassword) {
            if (typeof showStudioToast === 'function') {
                showStudioToast("Password Mismatch", "Passwords do not match. Please verify and retry.", "error");
            } else {
                alert("Passwords do not match! Please check your credentials.");
            }
            return;
        }

        // Save new administrator profile settings
        const newAdmin = { 
            name, 
            email, 
            phone, 
            username, 
            password,
            role: "Principal Designer",
            avatar: "interior home pic.jpeg"
        };
        localStorage.setItem('adminProfile', JSON.stringify(newAdmin));
        
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.textContent = "Creating Studio Account...";
        }

        if (typeof showStudioToast === 'function') {
            showStudioToast("Registration Complete", "Business account established! Routing to sign-in...", "success");
            setTimeout(() => {
                window.location.href = "login.html";
            }, 1200);
        } else {
            alert("Business Workspace Account Registered Successfully! Proceeding to Login.");
            window.location.href = "login.html";
        }
    });
}

// --- LOGIN LOGIC ---
const loginForm = document.getElementById('loginForm');
if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const usernameInput = document.getElementById('loginUsername').value.trim();
        const passwordInput = document.getElementById('loginPassword').value;

        // Verify input elements match current system owner profile records
        const currentAdmin = JSON.parse(localStorage.getItem('adminProfile')) || adminProfile;

        if (usernameInput === currentAdmin.username && passwordInput === currentAdmin.password) {
            const submitBtn = loginForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Entering Workspace...";
            }

            if (typeof showStudioToast === 'function') {
                showStudioToast("Access Granted", `Welcome back, ${currentAdmin.name}. Opening StudioCraft...`, "success");
                setTimeout(() => {
                    window.location.href = "dashboard.html";
                }, 900);
            } else {
                alert(`Access Granted. Welcome back to your Workspace, ${currentAdmin.name}!`);
                window.location.href = "dashboard.html";
            }
        } else {
            if (typeof showStudioToast === 'function') {
                showStudioToast("Authentication Failed", "Invalid workspace credentials. Use admin / password.", "error");
            } else {
                alert("Invalid business credentials! Access denied to internal operations. Default credentials: admin / password");
            }
        }
    });
}

// Demo quick-fill helper for convenience
window.fillDemoCredentials = function() {
    const userField = document.getElementById('loginUsername');
    const passField = document.getElementById('loginPassword');
    if (userField && passField) {
        const currentAdmin = JSON.parse(localStorage.getItem('adminProfile')) || adminProfile;
        userField.value = currentAdmin.username || "admin";
        passField.value = currentAdmin.password || "password";
        if (typeof showStudioToast === 'function') {
            showStudioToast("Credentials Loaded", "Pre-filled default studio credentials.", "info");
        }
    }
};
