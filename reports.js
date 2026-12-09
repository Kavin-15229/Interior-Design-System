/**
 * StudioCraft Admin - Practice Performance & Audit Statement Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", async function () {
    const clientsTally = document.getElementById('repClientsTally');
    const projectsTally = document.getElementById('repProjectsTally');
    const grossValue = document.getElementById('repGrossValue');
    const arrearsValue = document.getElementById('repArrearsValue');
    const reportDate = document.getElementById('reportGenDate');
    const tableBody = document.getElementById('reportTableBody');
    const money = value => "₹" + (Number(value) || 0).toLocaleString('en-IN');

    if (reportDate) {
        reportDate.innerText = new Date().toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        });
    }

    try {
        const [clientsResponse, projectsResponse, paymentsResponse] = await Promise.all([
            fetch('/api/clients'), fetch('/api/projects'), fetch('/api/payments')
        ]);
        
        if (!clientsResponse.ok || !projectsResponse.ok || !paymentsResponse.ok) {
            throw new Error('The Java server returned an error while loading report data.');
        }

        const [clients, projects, payments] = await Promise.all([
            clientsResponse.json(), projectsResponse.json(), paymentsResponse.json()
        ]);

        const clientMap = Object.fromEntries(clients.map(client => [String(client.id), client]));
        const totalBudget = projects.reduce((sum, project) => sum + (Number(project.estimatedBudget ?? project.budget) || 0), 0);
        const totalCollected = payments.reduce((sum, payment) => sum + (Number(payment.amount) || 0), 0);

        if (clientsTally) clientsTally.innerText = clients.length;
        if (projectsTally) projectsTally.innerText = projects.length;
        if (grossValue) grossValue.innerText = money(totalBudget);
        if (arrearsValue) arrearsValue.innerText = money(Math.max(0, totalBudget - totalCollected));

        if (!tableBody) return;
        tableBody.innerHTML = '';
        
        if (!projects.length) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                        <div style="font-size: 1.5rem; margin-bottom: 8px;">📈</div>
                        <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Contract Records Archived</div>
                        <div style="font-size: 0.85rem;">Commission projects on the Projects workspace to generate audit analytics.</div>
                    </td>
                </tr>
            `;
            return;
        }

        projects.forEach(project => {
            const row = document.createElement('tr');
            const client = clientMap[String(project.clientId)];
            const status = project.status || 'Planning';
            
            let badgeClass = 'badge-planning';
            if (/in progress/i.test(status) || /in_progress/i.test(status)) badgeClass = 'badge-progress';
            if (/completed|design selected/i.test(status)) badgeClass = 'badge-design';

            const clientName = client ? client.name : `Client Ref #${project.clientId || '101'}`;

            row.innerHTML = `
                <td>
                    <div style="font-weight: 600; color: var(--charcoal-900);">${escapeHtml(project.title || 'Untitled Space')}</div>
                    <div style="font-size: 0.78rem; color: var(--warm-grey-400);">#PRJ${project.id || '101'}</div>
                </td>
                <td style="color: var(--charcoal-800);">${escapeHtml(clientName)}</td>
                <td><span class="badge ${badgeClass}">${escapeHtml(status)}</span></td>
                <td><strong style="font-family: var(--font-serif); font-size: 1.25rem; color: var(--charcoal-900);">${money(project.estimatedBudget ?? project.budget)}</strong></td>
            `;
            tableBody.appendChild(row);
        });
    } catch (error) {
        console.warn('Live report note:', error);
        if (tableBody) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                        <div style="font-size: 1.5rem; margin-bottom: 8px;">📊</div>
                        <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">Audit Data Awaiting Live Server Connection</div>
                        <div style="font-size: 0.85rem;">Ensure the Java backend is active on port 8000 to synchronize live financial metrics.</div>
                    </td>
                </tr>
            `;
        }
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }
});
