/**
 * StudioCraft Admin - Budget & Commercial Quotations Controller
 * Workspace Synchronization Layer for Java OOP Backend on Port 8000
 */

document.addEventListener("DOMContentLoaded", function() {
    // 1. Recover the cached choice context generated from our Designs detail phase
    const cachedTheme = JSON.parse(localStorage.getItem('selectedThemeBudget')) || { 
        title: "Royal Living Room (Default)", 
        cost: 350000 
    };

    // Inject base values into forms fields
    const titleField = document.getElementById('calcThemeTitle');
    const priceField = document.getElementById('calcBasePrice');
    if (titleField) titleField.value = cachedTheme.title;
    if (priceField) priceField.value = cachedTheme.cost;

    // Field Query Node Selectors
    const materialSelect = document.getElementById('calcMaterialCost');
    const laborSelect = document.getElementById('calcLaborCost');
    const taxSelect = document.getElementById('calcTaxRate');

    // Run computation loops initially on load parameters
    calculateEstimate();

    // 2. Attach clean event handlers listening for choices drop selector changes
    if (materialSelect && laborSelect && taxSelect) {
        [materialSelect, laborSelect, taxSelect].forEach(selectNode => {
            selectNode.addEventListener('change', calculateEstimate);
        });
    }

    // 3. Mathematical Execution Tally Logic
    function calculateEstimate() {
        const basePrice = parseFloat(cachedTheme.cost || 0);

        // Define a baseline professional materials unit value (₹30,000 per index level)
        const materialBaseUnit = 30000;
        const selectedMaterialIndex = parseFloat(materialSelect ? materialSelect.value : 0) || 0;
        const calculatedMaterialCost = selectedMaterialIndex * materialBaseUnit;

        // Define a baseline professional labor surcharge value (₹25,000 per index level)
        const laborBaseUnit = 25000; 
        const selectedLaborIndex = parseFloat(laborSelect ? laborSelect.value : 0) || 0;
        const calculatedLaborCost = selectedLaborIndex * laborBaseUnit;

        // Map Level index numbers directly to Indian standard taxation percentage values
        const taxLevel = parseFloat(taxSelect ? taxSelect.value : 2);
        let taxPercent = 0;
        if (taxLevel === 2) taxPercent = 18; // Schedule 2 mapped to luxury tier GST
        if (taxLevel === 1) taxPercent = 5;  // Schedule 1 mapped to standard tier GST
        if (taxLevel === 0) taxPercent = 0;  // Schedule 0 mapped to tax-exempt tier

        // Core Sum operations arithmetic
        const subtotal = basePrice + calculatedMaterialCost + calculatedLaborCost;
        const calculatedTax = subtotal * (taxPercent / 100);
        const grandTotal = subtotal + calculatedTax;

        // Render formatted local currency digits safely across ledger rows
        const ledgerBase = document.getElementById('ledgerBase');
        const ledgerMaterial = document.getElementById('ledgerMaterial');
        const ledgerLabor = document.getElementById('ledgerLabor');
        const ledgerTaxPercent = document.getElementById('ledgerTaxPercent');
        const ledgerTax = document.getElementById('ledgerTax');
        const ledgerTotal = document.getElementById('ledgerTotal');

        if (ledgerBase) ledgerBase.innerText = "₹" + basePrice.toLocaleString('en-IN');
        if (ledgerMaterial) ledgerMaterial.innerText = "₹" + calculatedMaterialCost.toLocaleString('en-IN');
        if (ledgerLabor) ledgerLabor.innerText = "₹" + calculatedLaborCost.toLocaleString('en-IN');
        if (ledgerTaxPercent) ledgerTaxPercent.innerText = taxPercent;
        if (ledgerTax) ledgerTax.innerText = "₹" + Math.round(calculatedTax).toLocaleString('en-IN');
        if (ledgerTotal) ledgerTotal.innerText = "₹" + Math.round(grandTotal).toLocaleString('en-IN');
    }

    // 4. Save Finalized Calculations into Workspace Session Framework Context
    const saveEstimateBtn = document.getElementById('saveEstimateBtn');
    if (saveEstimateBtn) {
        saveEstimateBtn.addEventListener('click', function() {
            const finalTally = document.getElementById('ledgerTotal')?.innerText || "₹0";
            
            // Cache this calculated global figure for our upcoming Payments Tracker view module phase
            localStorage.setItem('calculatedTotalProjectBudget', finalTally);
            
            if (typeof showStudioToast === 'function') {
                showStudioToast("Quotation Locked", `Budget secured: ${finalTally}. Financial ceiling synced to Payments module.`, "success");
            } else {
                alert(`Budget Estimate Sheet Secured Successfully!\nLocked Total: ${finalTally}\n\nThis exact financial ceiling profile has been updated inside your global payment trackers context!`);
            }
        });
    }
});
