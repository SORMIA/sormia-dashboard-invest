// CONFIGURATION SORMIA
const ACCENT='#891FDC', GR='#10B981', RD='#EF4444', GY='#6B7280', DARK='#0A0A0A';

let P = { prix:280000, apport:50000, taux:3.8, duree:20, loyer:1200, charges:180, taxe:1400, tmi:30, mobilier:8000, valo:2.5 };
let S = { vac:0, htx:0, hch:0 };
let projLoyer = 1400; 
let TAB = 'dashboard', modal = false;

const fr=(n,d=0)=>new Intl.NumberFormat('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d}).format(isNaN(n)||!isFinite(n)?0:n);
const eu=(n,d=0)=>fr(n,d)+'\u202f€';
const pc=(n,d=1)=>fr(n,d)+'\u202f%';

// MOTEUR FINANCIER SOLIDE (Issu de ton artefact initial)
function mens(cap,tx,dur){if(tx<=0)return cap/(dur*12);const r=tx/100/12,n=dur*12;return cap*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);}
function buildTbl(cap,tx,dur){const r=tx/100/12,m=mens(cap,tx,dur);let b=cap;const t=[];for(let i=0;i<dur*12;i++){const int=b*r,pri=Math.min(m-int,b);b=Math.max(0,b-pri);t.push({pri,int,bal:b});}return t;}
function irr(fl){const npv=r=>fl.reduce((s,c,t)=>s+c/Math.pow(1+r,t),0);let lo=-0.9,hi=5;for(let i=0;i<100;i++){const m=(lo+hi)/2;npv(lo)*npv(m)<0?hi=m:lo=m;}return(lo+hi)/2;}

function compute(customLoyer = null){
  const l = customLoyer !== null ? customLoyer : P.loyer;
  const notaire=P.prix*.075, capital=P.prix-P.apport+notaire, invest=P.apport+notaire;
  const m=mens(capital,P.taux,P.duree), cfM=l-m-P.charges-P.taxe/12, cfA=cfM*12;
  const rBrut=P.prix>0?(l*12)/P.prix*100:0;
  const tbl=buildTbl(capital,P.taux,P.duree);
  const cap120=tbl.slice(0,120).reduce((s,x)=>s+x.pri,0);
  const int1=tbl.slice(0,12).reduce((s,x)=>s+x.int,0);
  const amB=(P.prix*.85)/25, amM=P.mobilier/5, amT=amB+amM;
  const lA=l*12, cA=P.charges*12+P.taxe;
  const iRF=Math.max(0,lA-cA-int1)*(P.tmi/100+.172);
  const iLM=Math.max(0,lA-cA-amT)*(P.tmi/100+.172);
  const rev10=P.prix*Math.pow(1+P.valo/100,10);
  const fl=[-invest,...Array.from({length:10},(_,i)=>i<9?cfA:cfA+rev10-tbl[119].bal)];
  const tri=irr(fl)*100;
  return {notaire,capital,invest,m,cfM,cfA,rBrut,cap120,amB,amM,amT,iRF,iLM,tri,rev10};
}

// RENDU DES VUES
function render(){
  const C = compute();
  const app = document.getElementById('app');
  const modRoot = document.getElementById('modal-root');

  if(TAB==='dashboard'){
    app.innerHTML = `
      <div class="g4" style="margin-bottom:20px">
        <div class="kpi"><span class="lbl">TRI à 10 ans</span><div style="font-size:28px; font-weight:700; color:${C.tri>=6?GR:ACCENT}">${pc(C.tri,1)}</div></div>
        <div class="kpi"><span class="lbl">Cash-flow net</span><div style="font-size:28px; font-weight:700; color:${C.cfM>=0?GR:RD}">${eu(C.cfM,0)}</div></div>
        <div class="kpi"><span class="lbl">Remboursement (10a)</span><div style="font-size:28px; font-weight:700; color:var(--accent)">${eu(C.cap120,0)}</div></div>
        <div class="kpi"><span class="lbl">Rendement brut</span><div style="font-size:28px; font-weight:700;">${pc(C.rBrut,2)}</div></div>
      </div>
      <div class="g2">
        <div class="card">
          <h3 style="font-family:'DM Serif Display'; margin-bottom:15px">Paramètres du Bien</h3>
          <div class="g2">
            <div><span class="lbl">Prix d'achat</span><input type="number" class="fi" id="in_prix" value="${P.prix}"></div>
            <div><span class="lbl">Apport</span><input type="number" class="fi" id="in_apport" value="${P.apport}"></div>
            <div><span class="lbl">Loyer</span><input type="number" class="fi" id="in_loyer" value="${P.loyer}"></div>
            <div><span class="lbl">Taux %</span><input type="number" class="fi" id="in_taux" value="${P.taux}" step="0.1"></div>
          </div>
          <div style="margin-top:15px; padding:12px; background:#F8F8F8; border-radius:8px; font-size:13px">
            <div style="display:flex; justify-content:space-between"><span>Emprunt</span><b>${eu(C.capital)}</b></div>
            <div style="display:flex; justify-content:space-between; margin-top:5px"><span>Mensualité</span><b>${eu(C.m,0)}/m</b></div>
          </div>
        </div>
        <div class="card">
          <h3 style="font-family:'DM Serif Display'; margin-bottom:15px">Fiscalité Comparée</h3>
          <div style="padding:12px; border-radius:8px; background:#FFF5F5; border:1px solid #FED7D7; margin-bottom:10px">
            <div style="display:flex; justify-content:space-between"><span style="font-size:12px; font-weight:600">Revenus Fonciers</span><b style="color:${RD}">${eu(C.iRF,0)}/an</b></div>
          </div>
          <div style="padding:12px; border-radius:8px; background:#F0FDF4; border:1px solid #D1FAE5">
            <div style="display:flex; justify-content:space-between"><span style="font-size:12px; font-weight:600">LMNP (Amortissement)</span><b style="color:${GR}">${eu(C.iLM,0)}/an</b></div>
          </div>
          <div style="margin-top:10px; font-size:11px; color:${GY}">LMNP permet d'économiser <b>${eu(C.iRF-C.iLM,0)}</b> d'impôts par an.</div>
        </div>
      </div>`;
  }

  if(TAB==='projection'){
    const C_act = compute(P.loyer);
    const C_new = compute(projLoyer);
    const delta = C_new.cfM - C_act.cfM;
    app.innerHTML = `
      <div class="card">
        <h2 style="font-family:'DM Serif Display'; margin-bottom:10px">Simulateur de Hausse de Loyer</h2>
        <p style="color:${GY}; font-size:14px; margin-bottom:25px">Comparez votre loyer actuel avec un objectif de marché pour mesurer l'impact sur votre effort d'épargne.</p>
        <div class="g2">
          <div class="kpi" style="border-style:dashed">
            <span class="lbl">Loyer Cible</span>
            <input type="range" id="sl_proj" min="500" max="3500" value="${projLoyer}" style="width:100%; accent-color:${ACCENT}">
            <div style="font-size:32px; font-weight:700; color:${ACCENT}; margin-top:10px">${eu(projLoyer,0)}</div>
          </div>
          <div class="kpi" style="background:${ACCENT}10; border-color:${ACCENT}">
            <span class="lbl">Impact Cash-Flow</span>
            <div style="font-size:32px; font-weight:700; color:${delta>=0?GR:RD}">${delta>=0?'+':''}${eu(delta,0)}<small style="font-size:14px">/mois</small></div>
            <div style="font-size:13px; margin-top:5px">Soit <b>${eu(delta*12,0)}</b> de gain net annuel.</div>
          </div>
        </div>
      </div>`;
  }

  if(TAB==='pv'){
    app.innerHTML = `<div class="card"><h2 style="font-family:'DM Serif Display'">Calcul Plus-Value</h2><p>Section en cours de synchronisation avec la data SORMIA...</p></div>`;
  }

  if(modal) modRoot.innerHTML = `<div style="position:fixed; inset:0; background:rgba(0,0,0,0.5); display:flex; align-items:center; justify-content:center; z-index:1000"><div class="card" style="width:400px"><h2>Rapport Flash</h2><p>Investissement : ${eu(C.invest,0)}</p><p>Mensualité : ${eu(C.m,0)}</p><button onclick="modal=false;render()" class="tab-btn tab-on" style="width:100%; margin-top:15px">Fermer</button></div></div>`;
  else modRoot.innerHTML = '';

  bind();
}

function bind(){
  document.getElementById('tab_db')?.addEventListener('click', ()=>{TAB='dashboard'; render();});
  document.getElementById('tab_proj')?.addEventListener('click', ()=>{TAB='projection'; render();});
  document.getElementById('tab_pv')?.addEventListener('click', ()=>{TAB='pv'; render();});
  document.getElementById('btnModal')?.addEventListener('click', ()=>{modal=true; render();});

  ['prix','apport','loyer','taux'].forEach(id=>{
    document.getElementById('in_'+id)?.addEventListener('input', (e)=>{
      P[id] = parseFloat(e.target.value) || 0;
      clearTimeout(upTimer); upTimer = setTimeout(render, 300);
    });
  });
  document.getElementById('sl_proj')?.addEventListener('input', (e)=>{
    projLoyer = parseFloat(e.target.value);
    render();
  });
}

render();