/**
 * StudioCraft Admin - Payments & Billing Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    // Structural DOM Elements Matching HTML Layout Mappings
    const projectSelect = document.getElementById('payClientSelect');
    const paymentForm = document.getElementById('recordPaymentForm');
    const historyBody = document.getElementById('paymentHistoryBody');
    const tierSelect = document.getElementById('paymentTier') || document.getElementById('paymentMethodSelector');

    // Dashboard Total Account Summary Card Fields
    const budgetTotalEl = document.getElementById('payTotalBudget') || document.getElementById('dashTotalBudget');
    const amountPaidEl = document.getElementById('payAmountPaid');
    const remainingAmountEl = document.getElementById('payRemainingAmount');

    // Load Centralized Project Map to Stitch Correct Project Names into Ledger
    let projectMap = {};

    function loadBillingData() {
        // Pull project pipeline collections straight from the Java Layer
        fetch(API_ENDPOINTS.projects)
            .then(res => { if (!res.ok) throw new Error(`Projects request failed: HTTP ${res.status}`); return res.json(); })
            .then(projects => {
                projectMap = {};
                if (projectSelect) {
                    projectSelect.innerHTML = '<option value="" disabled selected>Select active project pipeline</option>';
                    
                    if (!projects || projects.length === 0) {
                        const opt = document.createElement('option');
                        opt.text = "⚠️ No active project assignments found.";
                        opt.disabled = true;
                        projectSelect.add(opt);
                    } else {
                        projects.forEach(proj => {
                            const finalId = proj.id || proj.clientId;
                            projectMap[finalId] = proj;

                            const opt = document.createElement('option');
                            const finalTitle = proj.title || "Unnamed Concept";
                            const budget = parseFloat(proj.budget || proj.estimatedBudget) || 0;
                            
                            opt.value = finalId;
                            opt.setAttribute('data-budget', budget);
                            opt.setAttribute('data-title', finalTitle);
                            opt.text = `${finalTitle} (Ref: #PRJ${finalId}) — Ceiling: ₹${budget.toLocaleString('en-IN')}`;
                            projectSelect.add(opt);
                        });
                    }
                }
                
                // Chain directly into ledger payment processing engine
                loadPaymentsFromServer();
            })
            .catch(err => {
                console.warn("Payment pipeline listing note:", err);
                loadPaymentsFromServer();
            });
    }

    function loadPaymentsFromServer() {
        fetch(API_ENDPOINTS.payments)
            .then(res => res.ok ? res.json() : [])
            .then(payments => {
                let totalCollectedAmount = 0;
                const aggregateBudgetCeiling = Object.values(projectMap).reduce((sum, project) => {
                    return sum + (parseFloat(project.estimatedBudget ?? project.budget) || 0);
                }, 0);

                if (historyBody) historyBody.innerHTML = "";

                if (!payments || payments.length === 0) {
                    if (historyBody) {
                        historyBody.innerHTML = `
                            <tr>
                                <td colspan="4" style="text-align: center; color: var(--warm-grey-400); padding: 36px 20px;">
                                    <div style="font-size: 1.5rem; margin-bottom: 8px;">💳</div>
                                    <div style="font-weight: 600; color: var(--charcoal-900); margin-bottom: 4px;">No Transactions Recorded Yet</div>
                                    <div style="font-size: 0.85rem;">Record a client milestone installment on the left to initialize the ledger.</div>
                                </td>
                            </tr>
                        `;
                    }
                } else {
                    payments.forEach(tx => {
                        const amount = parseFloat(tx.amount) || 0;
                        totalCollectedAmount += amount;
                        
                        // Look up project attributes to find descriptive names dynamically
                        const matchedProj = projectMap[tx.projectId || tx.clientId];
                        const displayProjectName = matchedProj ? matchedProj.title : `Commission #${tx.clientId || '101'}`;

                        if (historyBody) {
                            const row = document.createElement('tr');
                            row.innerHTML = `
                                <td><strong style="color: var(--charcoal-900); font-family: var(--font-sans);">#TX-${tx.id || tx.paymentId || '1001'}</strong></td>
                                <td>
                                    <div style="font-weight: 600; color: var(--charcoal-900); font-size: 0.95rem;">${escapeHtml(displayProjectName)}</div>
                                    <div style="font-size: 0.78rem; color: var(--deep-olive);">Ref: #${escapeHtml(String(tx.clientId || ''))}</div>
                                </td>
                                <td><span class="badge badge-planning">${escapeHtml(tx.paymentMethod || 'Milestone Settlement')}</span></td>
                                <td style="color: var(--deep-olive); font-weight: 700; font-family: var(--font-serif); font-size: 1.2rem;">+ ₹${amount.toLocaleString('en-IN')}</td>
                            `;
                            historyBody.appendChild(row);
                        }
                    });
                }

                // Compute outstanding balance margins across live memory engines
                const outstandingReceivable = aggregateBudgetCeiling - totalCollectedAmount;

                // Safely update functional dashboard numeric totals blocks
                if (budgetTotalEl) budgetTotalEl.innerText = "₹" + aggregateBudgetCeiling.toLocaleString('en-IN');
                if (amountPaidEl) amountPaidEl.innerText = "₹" + totalCollectedAmount.toLocaleString('en-IN');
                if (remainingAmountEl) remainingAmountEl.innerText = "₹" + (outstandingReceivable < 0 ? 0 : outstandingReceivable).toLocaleString('en-IN');
            })
            .catch(err => console.warn("Error updating transaction histories:", err));
    }

    if (paymentForm) {
        paymentForm.addEventListener('submit', function(e) {
            e.preventDefault();

            if (!projectSelect.value) {
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Selection Required", "Please select an active project pipeline mapping.", "error");
                } else {
                    alert("Please select an active project assignment pipeline mapping.");
                }
                return;
            }

            const selectedOption = projectSelect.options[projectSelect.selectedIndex];
            const projectBudget = parseFloat(selectedOption.getAttribute('data-budget') || 0);
            
            // Calculate standardized milestone thresholds
            let selectedTierIndex = tierSelect ? parseInt(tierSelect.value) : 2;
            if (isNaN(selectedTierIndex)) selectedTierIndex = 2;

            let calculatedValue = projectBudget * 0.50; // Default 50% milestone logic fallback
            if (selectedTierIndex === 1) calculatedValue = projectBudget * 0.30;
            if (selectedTierIndex === 0) calculatedValue = projectBudget * 0.20;

            const submitBtn = paymentForm.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = "Posting Transaction...";
            }

            // Match exact keys expected by MainApp.java string match parameters
            const payload = {
                clientId: projectSelect.value, 
                amount: calculatedValue,
                paymentMethod: tierSelect && tierSelect.options[tierSelect.selectedIndex] ? tierSelect.options[tierSelect.selectedIndex].text : "Bank Transfer"
            };

            fetch(API_ENDPOINTS.payments, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            })
            .then(res => {
                if (!res.ok) throw new Error("Server frame rejected serialization bundle payload parameters.");
                return res.json();
            })
            .then(() => {
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Transaction Posted", `Logged installment of ₹${calculatedValue.toLocaleString('en-IN')} successfully.`, "success");
                } else {
                    alert(`Transaction Posted Successfully!\nAmount Logged: ₹${calculatedValue.toLocaleString('en-IN')}`);
                }
                paymentForm.reset();
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Post Installment Transaction";
                }
                loadBillingData(); // Force live recalculation of layout metrics cards
            })
            .catch(err => {
                console.error("Posting transaction failed:", err);
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = "Post Installment Transaction";
                }
                if (typeof showStudioToast === 'function') {
                    showStudioToast("Posting Failed", "Could not process transaction via Java Server framework layers.", "error");
                } else {
                    alert("Could not process transaction via Java Server framework layers.");
                }
            });
        });
    }

    function escapeHtml(str) {
        if (!str) return '';
        return str.toString().replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
    }

    // Fire data loading trigger directly on entry context instantiation
    loadBillingData();
});
