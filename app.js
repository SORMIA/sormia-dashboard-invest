// ÉTAT GLOBAL
let state = {
    params: {
        prix: 280000,
        apport: 50000,
        taux: 3.8,
        duree: 20,
        loyerActuel: 1200,
        charges: 180,
        taxe: 1400,
        tmi: 30
    },
    projectionLoyer: 1400, // Valeur par défaut pour le comparatif
    activeTab: 'dashboard'
};

// MOTEUR DE CALCUL
const computeFinances = (loyer) => {
    const p = state.params;
    const notaire = p.prix * 0.075;
    const capitalEmprunte = p.prix - p.apport + notaire;
    
    // Mensualité
    const r = p.taux / 100 / 12;
    const n = p.duree * 12;
    const mensualite = capitalEmprunte * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1);
    
    const sortiesMois = mensualite + p.charges + (p.taxe / 12);
    const cashFlowBrut = loyer - sortiesMois;
    
    return {
        mensualite,
        sortiesMois,
        cashFlowBrut,
        notaire,
        capitalEmprunte
    };
};

// RENDU DES VUES
const renderDashboard = () => {
    const data = computeFinances(state.params.loyerActuel);
    return `
        <div class="grid-2">
            <div class="card">
                <div class="section-label">Configuration</div>
                <div class="field-group">
                    <label class="label-ui">Prix d'achat (€)</label>
                    <input type="number" class="input-ui" value="${state.params.prix}" data-key="prix">
                </div>
                <div class="field-group">
                    <label class="label-ui">Loyer mensuel (€)</label>
                    <input type="number" class="input-ui" value="${state.params.loyerActuel}" data-key="loyerActuel">
                </div>
                </div>
            
            <div class="card-accent">
                <div class="section-label" style="color: var(--accent-deep)">Performance Actuelle</div>
                <div class="flex-between">
                    <span>Cash-flow mensuel</span>
                    <span class="kpi-val" style="color: ${data.cashFlowBrut >= 0 ? 'var(--success)' : 'var(--danger)'}">
                        ${Math.round(data.cashFlowBrut)} €
                    </span>
                </div>
                <p class="text-secondary" style="font-size: 12px; margin-top: 8px;">
                    Basé sur un loyer de ${state.params.loyerActuel} € et ${Math.round(data.sortiesMois)} € de frais.
                </p>
            </div>
        </div>
    `;
};

const renderProjection = () => {
    const current = computeFinances(state.params.loyerActuel);
    const projected = computeFinances(state.projectionLoyer);
    const delta = projected.cashFlowBrut - current.cashFlowBrut;

    return `
        <div class="card">
            <div class="section-label">Comparateur de Loyers</div>
            <p class="text-secondary" style="margin-bottom: 24px;">Ajustez le loyer projeté pour voir l'impact immédiat sur votre effort d'épargne.</p>
            
            <div class="grid-2">
                <div class="field-group">
                    <label class="label-ui">Loyer Projeté (€)</label>
                    <input type="range" min="500" max="3000" step="50" value="${state.projectionLoyer}" id="range-proj" style="width:100%; accent-color: var(--accent);">
                    <div class="flex-between" style="margin-top:10px">
                        <span style="font-weight:600; color: var(--accent)">${state.projectionLoyer} € / mois</span>
                    </div>
                </div>

                <div class="card-accent" style="background: white; border-style: dashed;">
                    <div class="section-label">Impact Différentiel</div>
                    <div class="flex-between">
                        <span class="text-secondary">Gain / Perte CF</span>
                        <span class="kpi-val" style="color: var(--accent)">+ ${Math.round(delta)} €</span>
                    </div>
                </div>
            </div>
        </div>

        <div class="card">
             <canvas id="projectionChart" height="200"></canvas>
        </div>
    `;
};

// INITIALISATION & EVENTS
const updateUI = () => {
    const container = document.getElementById('app-content');
    if (state.activeTab === 'dashboard') container.innerHTML = renderDashboard();
    if (state.activeTab === 'projection') {
        container.innerHTML = renderProjection();
        initProjectionChart();
    }
    // ... logic pour PV
};

// Événements de navigation
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.activeTab = btn.dataset.tab;
        updateUI();
    });
});

// Écouteur global pour les inputs
document.addEventListener('input', (e) => {
    if (e.target.dataset.key) {
        state.params[e.target.dataset.key] = parseFloat(e.target.value);
        updateUI();
    }
    if (e.target.id === 'range-proj') {
        state.projectionLoyer = parseFloat(e.target.value);
        updateUI();
    }
});

const initProjectionChart = () => {
    const ctx = document.getElementById('projectionChart').getContext('2d');
    const c = computeFinances(state.params.loyerActuel);
    const p = computeFinances(state.projectionLoyer);
    
    new Chart(ctx, {
        type: 'bar',
        data: {
            labels: ['Loyer Actuel', 'Loyer Projeté'],
            datasets: [{
                label: 'Cash-Flow Mensuel',
                data: [c.cashFlowBrut, p.cashFlowBrut],
                backgroundColor: [ '#E8E8EC', '#891FDC'],
                borderRadius: 8
            }]
        },
        options: {
            plugins: { legend: { display: false } },
            scales: { y: { beginAtZero: true } }
        }
    });
};

// Premier rendu
updateUI();