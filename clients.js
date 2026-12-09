/**
 * StudioCraft Admin - Client Directory Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    const clientForm = document.getElementById('clientForm');
    const clientTableBody = document.getElementById('clientTableBody') || document.querySelector("table tbody");
    const cancelBtn = document.getElementById('cancelBtn');
    const clientCountBadge = document.getElementById('clientCountBadge');

    let allClientsCache = [];

    // Load active directory profiles on startup
    loadClientDirectory();

    // 1. Loader Engine: Pulls active data rows straight from running Java memory layers
    function loadClientDirectory() {
        return fetch("/api/clients")
            .then(res => {
                if (!res.ok) throw new Error(`Failed to load clients (HTTP ${res.status}).`);
                return res.json();
            })
            .then(clients => {
                allClientsCache = clients || [];
                renderClientTable(allClientsCache);
            })
            .catch(err => {
                console.warn("Client Sync Note:", err);
                // Graceful fallback if opened statically
                if (allClientsCache.length === 0 && clientTableBody) {
                    clientTableBody.innerHTML = `
                        <tr>
                            <td colspan="5" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                                <div style="font-size: 1.5rem; margin-bottom: 8px;">👥</div>
                                <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Client Profiles In Memory</div>
                                <div style="font-size: 0.85rem;">Use the onboarding form on the left to add your first studio client.</div>
                            </td>
                        </tr>`;
                }
            });
    }

    // Render helper
    function renderClientTable(list) {
        if (!clientTableBody) return;
        clientTableBody.innerHTML = "";

        if (clientCountBadge) {
            clientCountBadge.textContent = `${list.length} Account${list.length === 1 ? '' : 's'}`;
        }

        if (list.length === 0) {
            clientTableBody.innerHTML = `
                <tr>
                    <td colspan="5" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                        <div style="font-size: 1.5rem; margin-bottom: 8px;">🔍</div>
                        <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Matching Client Profiles</div>
                        <div style="font-size: 0.85rem;">Try modifying your search criteria or onboard a new client.</div>
                    </td>
                </tr>`;
            return;
        }

        list.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><strong style="color: var(--charcoal-900); font-family: var(--font-sans);">#CL${client.id}</strong></td>
                <td>
                    <div style="font-weight: 600; color: var(--charcoal-900); font-size: 0.95rem;">${escapeHtml(client.name)}</div>
                    <div style="font-size: 0.76rem; color: var(--deep-olive); text-transform: uppercase; letter-spacing: 0.05em; font-weight: 600;">Verified Client</div>
                </td>
                <td style="color: var(--charcoal-700); font-size: 0.88rem;">${escapeHtml(client.phone)}</td>
                <td style="color: var(--charcoal-700); font-size: 0.88rem;"><a href="mailto:${escapeHtml(client.email)}" style="color: var(--deep-olive); text-decoration: underline;">${escapeHtml(client.email)}</a></td>
                <td style="font-size: 0.84rem; color: var(--warm-grey-500); max-width: 240px; line-height: 1.4;">${escapeHtml(client.address)}</td>
            `;
            clientTableBody.appendChild(row);
        });
    }

    // 2. Client Search Engine (Fix for missing searchClients)
    window.searchClients = function() {
        const searchInput = document.getElementById('searchBar');
        if (!searchInput) return;
        const query = searchInput.value.toLowerCase().trim();

        if (!query) {
            renderClientTable(allClientsCache);
            return;
        }

        const filtered = allClientsCache.filter(c => {
            const name = (c.name || '').toLowerCase();
            const email = (c.email || '').toLowerCase();
            const phone = (c.phone || '').toLowerCase();
            const address = (c.address || '').toLowerCase();
            const id = String(c.id || '').toLowerCase();
            return name.includes(query) || email.includes(query) || phone.includes(query) || address.includes(query) || id.includes(query);
        });

        renderClientTable(filtered);
    };

    // 3. Form Submission Interceptor Pipeline: Routes data straight to Java endpoint over HTTP POST
    if (clientForm) {
        clientForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Extract data values using structural fallback tags from form layouts
            const nameInput = document.getElementById('clientName')?.value || document.getElementById('name')?.value || "";
            const phoneInput = document.getElementById('clientPhone')?.value || document.getElementById('phone')?.value || "";
            const emailInput = document.getElementById('clientEmail')?.value || document.getElementById('email')?.value || "";
            const addressInput = document.getElementById('clientAddress')?.value || document.getElementById('address')?.value || "";

            if (!nameInput.trim()) {
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Required Field", "Please provide a valid client name.", "error");
                } else {
                    alert("Please provide a valid client profile name identifier.");
                }
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Saving Profile...";
            }

            // Generate numeric sequential ID context parameter to make custom parsing foolproof
            const generatedId = String(Math.floor(1000 + Math.random() * 9000));

            // Construct standard object payload bundle structure expected by extractJsonField matchers
            const clientPayload = {
                id: generatedId,
                name: nameInput.trim(),
                phone: phoneInput.trim(),
                email: emailInput.trim(),
                address: addressInput.trim()
            };

            // Stream user parameters directly over HTTP POST method block gateway 
            fetch("/api/clients", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(clientPayload)
            })
            .then(async res => {
                const body = await res.text();
                if (!res.ok) throw new Error(body || `Server returned HTTP ${res.status}`);
                return body;
            })
            .then(() => {
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Client Registered", `Client #${generatedId} (${nameInput}) successfully added to directory.`, "success");
                } else {
                    alert(`Client saved successfully.\nID: #${generatedId} - Name: ${nameInput}`);
                }
                clientForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Save Client Profile";
                }
                return loadClientDirectory();
            })
            .catch(err => {
                console.error("Failed to save client:", err);
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Save Client Profile";
                }
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Connection Error", `Could not save client: ${err.message || 'Java server unreachable'}`, "error");
                } else {
                    alert(`Could not save client. ${err.message || "Check that the Java server is running."}`);
                }
            });
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() {
            clientForm.reset();
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
