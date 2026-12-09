/**
 * StudioCraft Admin - Dashboard Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", async function() {
    // 1. Greet the logged-in administrator dynamically
    const adminProfile = JSON.parse(localStorage.getItem('adminProfile'));
    if (adminProfile && adminProfile.name) {
        const welcomeHeading = document.getElementById('welcomeHeading');
        if (welcomeHeading) {
            welcomeHeading.innerText = `Welcome back, ${adminProfile.name}`;
        }
    }

    // 2. Fetch active datasets concurrently from Java Server using our common sync utility
    // This extracts real-time client entities, project arrays, and our quick lookup client map dictionary
    const { clients, projects, clientMap } = await fetchAndStitchData();

    // 3. Perform dynamic mathematical summaries for active metrics layouts
    let totalBudget = 0;
    projects.forEach(proj => {
        // Backend handles numeric budgets from our data structures
        totalBudget += parseFloat(proj.estimatedBudget ?? proj.budget ?? 0) || 0;
    });

    // Pending receivable thresholds for billing counters (e.g., 30% pending)
    let pendingPayments = totalBudget * 0.3; 

    // 4. Inject aggregated structural numbers straight into dashboard layout card counters
    const dashTotalClients = document.getElementById('dashTotalClients');
    const dashActiveProjects = document.getElementById('dashActiveProjects');
    const dashTotalBudget = document.getElementById('dashTotalBudget');
    const dashPendingPayments = document.getElementById('dashPendingPayments');

    if (dashTotalClients) dashTotalClients.innerText = clients.length;
    if (dashActiveProjects) dashActiveProjects.innerText = projects.length;
    if (dashTotalBudget) dashTotalBudget.innerText = "₹" + totalBudget.toLocaleString('en-IN');
    if (dashPendingPayments) dashPendingPayments.innerText = "₹" + Math.round(pendingPayments).toLocaleString('en-IN');

    // 5. Render pipeline status table rows dynamically without 'undefined' errors
    const tableBody = document.getElementById('dashProjectTableBody') || document.querySelector("table tbody");
    if (tableBody) {
        tableBody.innerHTML = ""; // Clear out existing static layout boilerplate structures

        if (projects.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                        <div style="font-size: 1.6rem; margin-bottom: 8px;">📐</div>
                        <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Active Project Assignments Found</div>
                        <div style="font-size: 0.85rem; margin-bottom: 14px;">Onboard a client profile or track a new commission to populate this pipeline.</div>
                        <a href="projects.html" class="btn btn-sm btn-primary">+ Initialize First Assignment</a>
                    </td>
                </tr>
            `;
        } else {
            projects.forEach(proj => {
                const row = document.createElement('tr');
                
                // CRITICAL FIX: Cross-reference foreign key to retrieve name property from lookup dictionary map
                const clientProfile = clientMap[proj.clientId];
                const displayClientName = clientProfile ? clientProfile.name : `Client #${proj.clientId || 'Unknown'}`;

                // Match status text cleanly with corresponding color badge styles inside style.css
                let badgeClass = "badge-planning";
                const projectStatus = proj.status ? proj.status.trim() : "PLANNING";
                
                if (projectStatus === "In Progress" || projectStatus === "IN_PROGRESS") badgeClass = "badge-progress";
                if (projectStatus === "Design Selected" || projectStatus === "COMPLETED" || projectStatus === "Completed") badgeClass = "badge-design";

                // Stitch the variables into exact dashboard pipeline column layout
                row.innerHTML = `
                    <td><strong style="color: var(--charcoal-900); font-family: var(--font-sans);">#PRJ${proj.id || '101'}</strong></td>
                    <td style="font-weight: 600; color: var(--charcoal-900);">${escapeHtml(displayClientName)}</td>
                    <td style="color: var(--warm-grey-500);">${escapeHtml(proj.title || 'Untitled Space')}</td>
                    <td><span class="badge ${badgeClass}">${escapeHtml(projectStatus)}</span></td>
                `;
                tableBody.appendChild(row);
            });
        }
    }

    // 6. Clean session logout logic pathing
    const logoutBtn = document.getElementById('logoutBtn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', function(e) {
            e.preventDefault(); 
            if (confirm("Are you sure you want to sign out and log secure session data out of this workspace?")) {
                localStorage.removeItem('currentAdminSession'); 
                window.location.href = "index.html"; 
            }
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
