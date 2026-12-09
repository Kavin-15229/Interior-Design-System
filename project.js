/**
 * StudioCraft Admin - Project Architectural Pipeline Controller
 * Standalone Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    const projectForm = document.getElementById('projectForm');
    const clientSelect = document.getElementById('projectClientDropdownSelector') || document.getElementById('projectClient');
    const projectTableBody = document.getElementById('projectTableBody') || document.querySelector("table tbody");
    const cancelBtn = document.getElementById('cancelBtn');
    const projectCountBadge = document.getElementById('projectCountBadge');

    let allProjectsCache = [];
    let clientMapCache = {};

    // Automatically trigger initial population arrays on entry
    loadDropdownAndGridData();

    function loadDropdownAndGridData() {
        // 1. Fetch live client list rows directly from Java server for dropdown selector
        fetch("/api/clients")
            .then(res => {
                if (!res.ok) throw new Error("Failed to load active client profiles.");
                return res.json();
            })
            .then(clients => {
                clientMapCache = {};
                if (clients && clients.length > 0) {
                    clients.forEach(c => {
                        clientMapCache[c.id] = c;
                    });
                }

                if (clientSelect) {
                    clientSelect.innerHTML = '<option value="" disabled selected>Select an onboarded client profile</option>';
                    
                    if (!clients || clients.length === 0) {
                        clientSelect.innerHTML = '<option value="" disabled>⚠️ No clients registered. Add a client first.</option>';
                    } else {
                        clients.forEach(client => {
                            const opt = document.createElement('option');
                            opt.value = client.id; 
                            opt.textContent = `${client.name} (Ref: #CL${client.id})`;
                            clientSelect.add(opt);
                        });
                    }
                }

                // Pull project records after client cache is generated
                return fetch("/api/projects");
            })
            .then(res => res ? res.json() : [])
            .then(projects => {
                allProjectsCache = projects || [];
                renderProjectTable(allProjectsCache);
            })
            .catch(err => {
                console.warn("Project sync note:", err);
                if (allProjectsCache.length === 0 && projectTableBody) {
                    projectTableBody.innerHTML = `
                        <tr>
                            <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                                <div style="font-size: 1.5rem; margin-bottom: 8px;">📐</div>
                                <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Project Assignments Tracked</div>
                                <div style="font-size: 0.85rem;">Initialize a contract on the left to begin monitoring this space.</div>
                            </td>
                        </tr>`;
                }
            });
    }

    // Render helper
    function renderProjectTable(list) {
        if (!projectTableBody) return;
        projectTableBody.innerHTML = "";

        if (projectCountBadge) {
            projectCountBadge.textContent = `${list.length} Project${list.length === 1 ? '' : 's'}`;
        }

        if (list.length === 0) {
            projectTableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                        <div style="font-size: 1.5rem; margin-bottom: 8px;">🔍</div>
                        <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Matching Project Pipelines</div>
                        <div style="font-size: 0.85rem;">Try modifying your search criteria or assign a new contract.</div>
                    </td>
                </tr>`;
            return;
        }

        list.forEach(proj => {
            const row = document.createElement('tr');
            
            let badgeClass = "badge-planning";
            const currentStatus = proj.status ? proj.status.trim() : "PLANNING";
            if (currentStatus === "In Progress" || currentStatus === "IN_PROGRESS") badgeClass = "badge-progress";
            if (currentStatus === "Completed" || currentStatus === "COMPLETED" || currentStatus === "Design Selected") badgeClass = "badge-design";

            const client = clientMapCache[proj.clientId];
            const clientName = client ? client.name : `Client Ref: #${proj.clientId}`;

            row.innerHTML = `
                <td><strong style="color: var(--charcoal-900); font-family: var(--font-sans);">#PRJ${proj.id || '101'}</strong></td>
                <td>
                    <div style="font-weight: 600; color: var(--charcoal-900); font-size: 0.95rem;">${escapeHtml(proj.title || 'Untitled Space Design')}</div>
                    <div style="font-size: 0.8rem; color: var(--deep-olive); margin-top: 2px;">👤 ${escapeHtml(clientName)}</div>
                    <div style="font-size: 0.76rem; color: var(--warm-grey-400); margin-top: 2px;">Typology: ${escapeHtml(proj.roomType || 'Interior Space')}</div>
                </td>
                <td><strong style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--charcoal-900);">₹${(parseFloat(proj.estimatedBudget || proj.budget) || 0).toLocaleString('en-IN')}</strong></td>
                <td><span class="badge ${badgeClass}">${escapeHtml(currentStatus)}</span></td>
            `;
            projectTableBody.appendChild(row);
        });
    }

    // 2. Project Search Engine (Fix for missing searchProjects)
    window.searchProjects = function() {
        const searchInput = document.getElementById('searchBar');
        if (!searchInput) return;
        const query = searchInput.value.toLowerCase().trim();

        if (!query) {
            renderProjectTable(allProjectsCache);
            return;
        }

        const filtered = allProjectsCache.filter(p => {
            const title = (p.title || '').toLowerCase();
            const room = (p.roomType || '').toLowerCase();
            const id = String(p.id || '').toLowerCase();
            const clientId = String(p.clientId || '').toLowerCase();
            const client = clientMapCache[p.clientId];
            const clientName = client ? (client.name || '').toLowerCase() : '';
            return title.includes(query) || room.includes(query) || id.includes(query) || clientId.includes(query) || clientName.includes(query);
        });

        renderProjectTable(filtered);
    };

    // 3. Form Submission Interceptor Pipeline: Bundles data structures into clean JSON for MainApp string extractors
    if (projectForm) {
        projectForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const titleInput = document.getElementById('projectTitle')?.value || document.getElementById('projectName')?.value || "Modern Concept Layout";
            const clientIdVal = clientSelect ? clientSelect.value : "";
            const roomTypeInput = document.getElementById('roomType')?.value || "Living Room";
            const budgetInput = document.getElementById('estimatedBudget')?.value || document.getElementById('projectBudget')?.value || "0";
            
            if (!clientIdVal) {
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Assignment Error", "Please designate an onboarded client for this contract.", "error");
                } else {
                    alert("Please select a valid onboarded client from the drop-down list.");
                }
                return;
            }

            const submitBtn = document.getElementById('submitBtn');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Syncing Pipeline...";
            }

            // Construct payload configuration utilizing exact string match tags for extractJsonField parameters
            const payload = {
                id: "P" + Math.floor(100 + Math.random() * 900),
                clientId: clientIdVal,
                title: titleInput,
                roomType: roomTypeInput,
                status: "IN_PROGRESS",
                estimatedBudget: parseFloat(budgetInput) || 0
            };

            fetch("/api/projects", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            .then(response => {
                if (!response.ok) throw new Error("Server transaction pipeline dropped transmission frame.");
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Contract Commissioned", `Project #${payload.id} (${titleInput}) registered!`, "success");
                } else {
                    alert("System Pipeline Notification: Project assignment synced successfully!");
                }
                projectForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Track Project Assignment";
                }
                loadDropdownAndGridData();
            })
            .catch(error => {
                console.error("Failed streaming data pipeline:", error);
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Track Project Assignment";
                }
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Sync Interrupted", "Could not stream project data configuration to Java server array.", "error");
                } else {
                    alert('Could not stream project data configuration to Java server array.');
                }
            });
        });
    }

    if (cancelBtn) {
        cancelBtn.addEventListener('click', function() { projectForm.reset(); });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
