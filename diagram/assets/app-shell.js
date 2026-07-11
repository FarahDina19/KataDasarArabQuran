(() => {
  'use strict';
  const store={get(k){try{return localStorage.getItem(k)}catch(_e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(_e){}},remove(k){try{localStorage.removeItem(k)}catch(_e){}}};
  const path = location.pathname;
  const file = path.split('/').pop() || 'index.html';
  const isIndex = file === 'index.html' || file === '';
  const type = isIndex ? 'index' : file.startsWith('semantic-map-') ? 'semantic' : file.startsWith('verse-card-') ? 'verse' : file.startsWith('morphology-chart-') ? 'morphology' : file.startsWith('comparison-chart-') ? 'comparison' : 'other';
  document.body.classList.add(`page-${type}`);

  const icons = {
    logo:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H11v16H7.5A2.5 2.5 0 0 0 5 21.5z"/><path d="M19 5.5A2.5 2.5 0 0 0 16.5 3H13v16h3.5A2.5 2.5 0 0 1 19 21.5z"/><path d="M8 7h1.5M14.5 7H16"/></svg>`,
    settings:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.8 1.8 0 0 0 .36 1.98l.06.06-2.78 2.78-.06-.06A1.8 1.8 0 0 0 15 19.4a1.8 1.8 0 0 0-1.1 1.65V21h-3.8v-.08A1.8 1.8 0 0 0 9 19.4a1.8 1.8 0 0 0-1.98.36l-.06.06-2.78-2.78.06-.06A1.8 1.8 0 0 0 4.6 15a1.8 1.8 0 0 0-1.65-1.1H3v-3.8h.08A1.8 1.8 0 0 0 4.6 9a1.8 1.8 0 0 0-.36-1.98l-.06-.06 2.78-2.78.06.06A1.8 1.8 0 0 0 9 4.6a1.8 1.8 0 0 0 1.1-1.65V3h3.8v.08A1.8 1.8 0 0 0 15 4.6a1.8 1.8 0 0 0 1.98-.36l.06-.06 2.78 2.78-.06.06A1.8 1.8 0 0 0 19.4 9a1.8 1.8 0 0 0 1.65 1.1H21v3.8h-.08A1.8 1.8 0 0 0 19.4 15z"/></svg>`,
    home:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10.5V20h13v-9.5M9.5 20v-6h5v6"/></svg>`,
    semantic:`<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><circle cx="5" cy="5" r="2"/><circle cx="19" cy="5" r="2"/><circle cx="5" cy="19" r="2"/><circle cx="19" cy="19" r="2"/><path d="m7 7 3 3m4 0 3-3m-7 7-3 3m7-3 3 3"/></svg>`,
    verse:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l3 3v15H6z"/><path d="M15 3v4h4M9 11h6M9 15h6"/></svg>`,
    morphology:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h6M14 6h6M8 4l2 2-2 2M14 12h6M4 12h6M8 10l2 2-2 2M4 18h6M14 18h6M16 16l-2 2 2 2"/></svg>`,
    compare:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5h12M16 2l4 3-4 3M16 19H4M8 16l-4 3 4 3"/></svg>`,
    close:`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>`
  };

  function addTopbar(){
    const top = document.createElement('header');
    top.className = 'lp-topbar';
    top.innerHTML = `<div class="lp-topbar-inner"><a class="lp-brand" href="${isIndex ? '#top' : '../index.html'}"><span class="lp-brand-mark">${icons.logo}</span><span>Al-Murottal</span></a><button class="lp-icon-btn" id="lpSettingsOpen" type="button" aria-label="Buka tetapan">${icons.settings}</button></div>`;
    document.body.prepend(top);
  }

  function slugFromFile(){
    return file.replace(/^(semantic-map-|verse-card-|morphology-chart-|comparison-chart-)/,'').replace(/\.html$/,'');
  }

  function addBottomNav(){
    const wrap = document.createElement('div');
    wrap.className = 'lp-bottom-wrap';
    let items;
    if(isIndex){
      items = [
        ['#top','home','Utama','index'],
        ['#senarai','semantic','Senarai','list'],
        ['#panduan','verse','Panduan','guide']
      ];
    } else {
      const slug = slugFromFile();
      items = [
        [`semantic-map-${slug}.html`,'semantic','Semantik','semantic'],
        [`verse-card-${slug}.html`,'verse','Ayat','verse'],
        [`morphology-chart-${slug}.html`,'morphology','Morfologi','morphology'],
        [`comparison-chart-${slug}.html`,'compare','Bandingan','comparison']
      ];
    }
    wrap.innerHTML = `<nav class="lp-bottom-nav" aria-label="Navigasi utama">${items.map(([href,icon,label,key])=>`<a href="${href}" class="${key===type || (isIndex&&key==='index')?'active':''}" aria-label="${label}">${icons[icon]}<span>${label}</span></a>`).join('')}</nav>`;
    document.body.append(wrap);
  }

  function addSettings(){
    const overlay = document.createElement('div');
    overlay.className = 'lp-settings-overlay';
    overlay.id = 'lpSettingsOverlay';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-modal','true');
    overlay.setAttribute('aria-label','Tetapan paparan');
    overlay.innerHTML = `<section class="lp-settings"><div class="lp-settings-head"><h2>Tetapan paparan</h2><button class="lp-icon-btn" id="lpSettingsClose" type="button" aria-label="Tutup tetapan">${icons.close}</button></div>
      <div class="lp-setting-row"><div class="lp-setting-copy"><b>Teks Arab lebih besar</b><small>Besarkan ayat dan kata dasar.</small></div><button class="lp-switch" data-setting="largeArabic" role="switch" aria-checked="false" aria-label="Teks Arab lebih besar"></button></div>
      <div class="lp-setting-row"><div class="lp-setting-copy"><b>Kurangkan animasi</b><small>Sesuai untuk paparan yang lebih tenang.</small></div><button class="lp-switch" data-setting="reduceMotion" role="switch" aria-checked="false" aria-label="Kurangkan animasi"></button></div>
      <div class="lp-setting-row"><div class="lp-setting-copy"><b>Kontras lebih tinggi</b><small>Gelapkan teks dan sempadan.</small></div><button class="lp-switch" data-setting="highContrast" role="switch" aria-checked="false" aria-label="Kontras lebih tinggi"></button></div>
      <div class="lp-settings-actions"><button class="lp-action secondary" id="lpResetSettings" type="button">Tetapkan semula</button><button class="lp-action primary" id="lpDoneSettings" type="button">Selesai</button></div></section>`;
    document.body.append(overlay);
    const keys = {largeArabic:'lp-large-arabic',reduceMotion:'lp-reduce-motion',highContrast:'lp-high-contrast'};
    const apply = () => Object.entries(keys).forEach(([key,cls])=>document.body.classList.toggle(cls,store.get(`lp:${key}`)==='1'));
    const sync = () => overlay.querySelectorAll('.lp-switch').forEach(btn=>btn.setAttribute('aria-checked',store.get(`lp:${btn.dataset.setting}`)==='1'?'true':'false'));
    apply(); sync();
    const open = () => {overlay.classList.add('open');sync();overlay.querySelector('#lpSettingsClose').focus();};
    const close = () => {overlay.classList.remove('open');document.getElementById('lpSettingsOpen')?.focus();};
    document.getElementById('lpSettingsOpen')?.addEventListener('click',open);
    overlay.querySelector('#lpSettingsClose').addEventListener('click',close);
    overlay.querySelector('#lpDoneSettings').addEventListener('click',close);
    overlay.addEventListener('click',e=>{if(e.target===overlay) close();});
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close();});
    overlay.querySelectorAll('.lp-switch').forEach(btn=>btn.addEventListener('click',()=>{const k=btn.dataset.setting;const on=store.get(`lp:${k}`)!=='1';store.set(`lp:${k}`,on?'1':'0');apply();sync();}));
    overlay.querySelector('#lpResetSettings').addEventListener('click',()=>{Object.keys(keys).forEach(k=>store.remove(`lp:${k}`));apply();sync();});
  }

  function enhanceHero(){
    if(isIndex) return;
    const hero = document.querySelector('header.panel, .hero');
    if(!hero) return;
    hero.classList.add('lp-page-hero');
    const badge = hero.querySelector('.badge,.chip');
    if(badge){
      const labels={semantic:'Diagram Semantik',verse:'Konteks Al-Quran',morphology:'Carta Morfologi',comparison:'Carta Perbandingan'};
      badge.textContent=labels[type] || badge.textContent;
    }
    const p = hero.querySelector('p');
    if(p) p.classList.add('lp-hero-subtitle');
    const title=hero.querySelector('h1');
    const rootEl=title?.querySelector('.arabic');
    const rootText=rootEl?.textContent.trim()||'';
    const originalCopy=p?.textContent.trim()||'';
    const meaning=originalCopy.includes('—')?originalCopy.split('—').slice(1).join('—').trim():'';
    if(title&&rootText){
      if(type==='semantic') title.innerHTML=`Akar Kata <span class="arabic">${rootText}</span>`;
      if(type==='morphology') title.innerHTML=`Perkembangan <span class="arabic">${rootText}</span>`;
      if(type==='comparison') title.innerHTML=`Bandingkan <span class="arabic">${rootText}</span>`;
      if(type==='verse') title.innerHTML=`Konteks Ayat <span class="arabic">${rootText}</span>`;
    }
    if(p&&meaning&&type==='semantic') p.textContent=`Meneroka keluarga makna ${meaning.toLowerCase()} melalui struktur linguistik Al-Quran.`;
    let no='—', forms='5 bentuk';
    const folder=path.split('/').slice(-2,-1)[0]||'';
    const m=folder.match(/^(\d{3})_/); if(m) no=String(Number(m[1])).padStart(3,'0');
    if(window.DATA?.unit?.forms) forms=`${window.DATA.unit.forms.length} bentuk`;
    if(type==='verse'){
      const tabs=document.querySelectorAll('.tab').length; forms=`${tabs||3} ayat`;
    }
    const stat = document.createElement('div');
    stat.className='lp-stats';
    stat.innerHTML=`<div class="lp-stat"><span class="lp-stat-icon">#</span><span class="lp-stat-copy"><small>KATA DASAR</small><b>Unit ${no}</b></span></div><div class="lp-stat"><span class="lp-stat-icon">⌘</span><span class="lp-stat-copy"><small>${type==='verse'?'CONTOH DISEMAK':'KANDUNGAN'}</small><b>${forms}</b></span></div>`;
    hero.append(stat);
  }

  function enhanceSemantic(){
    if(type!=='semantic') return;
    const svg=document.querySelector('.container svg[role="img"]')||document.querySelector('.container svg'); if(!svg) return;
    let defs=svg.querySelector('defs'); if(!defs){defs=document.createElementNS('http://www.w3.org/2000/svg','defs');svg.prepend(defs);}
    defs.insertAdjacentHTML('beforeend',`<filter id="lpNodeShadow" x="-40%" y="-50%" width="180%" height="210%"><feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#006875" flood-opacity=".13"/></filter><filter id="lpCoreShadow" x="-50%" y="-50%" width="200%" height="220%"><feDropShadow dx="0" dy="13" stdDeviation="12" flood-color="#00b8cc" flood-opacity=".30"/></filter>`);
    const directCircle=[...svg.children].find(el=>el.tagName?.toLowerCase()==='circle');
    if(directCircle){directCircle.setAttribute('fill','#08cfe4');directCircle.setAttribute('stroke','#ffffff');directCircle.setAttribute('stroke-width','6');directCircle.setAttribute('filter','url(#lpCoreShadow)');}
    const coreTexts=[...svg.children].filter(el=>el.tagName?.toLowerCase()==='text');coreTexts.forEach((t,i)=>{t.setAttribute('fill','#ffffff');if(i>0)t.setAttribute('display','none');});
    svg.querySelectorAll('g.node').forEach((g,i)=>{
      const c=g.querySelector('circle');
      if(c){
        const cx=Number(c.getAttribute('cx')),cy=Number(c.getAttribute('cy'));
        const rect=document.createElementNS('http://www.w3.org/2000/svg','rect');
        rect.setAttribute('x',String(cx-84));rect.setAttribute('y',String(cy-43));rect.setAttribute('width','168');rect.setAttribute('height','86');rect.setAttribute('rx','34');rect.setAttribute('fill','rgba(255,255,255,.94)');rect.setAttribute('stroke','#e3eef0');rect.setAttribute('stroke-width','2');rect.setAttribute('filter','url(#lpNodeShadow)');
        c.replaceWith(rect);
      }
      const texts=g.querySelectorAll('text');
      texts.forEach((t,j)=>{t.setAttribute('fill',j===0?'#9a25ae':'#263a3e');if(j===0)t.setAttribute('font-weight','800');});
      g.setAttribute('role','button');g.setAttribute('aria-label',g.dataset.info||`Bentuk ${i+1}`);
    });
    const shapes=[...svg.querySelectorAll('g.node rect')];
    if(directCircle) shapes.push(directCircle);
    const bounds=shapes.map(el=>el.tagName.toLowerCase()==='circle'?{x:Number(el.getAttribute('cx'))-Number(el.getAttribute('r')),y:Number(el.getAttribute('cy'))-Number(el.getAttribute('r')),w:Number(el.getAttribute('r'))*2,h:Number(el.getAttribute('r'))*2}:{x:Number(el.getAttribute('x')),y:Number(el.getAttribute('y')),w:Number(el.getAttribute('width')),h:Number(el.getAttribute('height'))});
    if(bounds.length){const minX=Math.min(...bounds.map(b=>b.x)),minY=Math.min(...bounds.map(b=>b.y)),maxX=Math.max(...bounds.map(b=>b.x+b.w)),maxY=Math.max(...bounds.map(b=>b.y+b.h)),pad=35;svg.setAttribute('viewBox',`${minX-pad} ${minY-pad} ${maxX-minX+pad*2} ${maxY-minY+pad*2}`);}
  }

  function rememberPage(){
    if(isIndex) return;
    const parts=path.split('/').filter(Boolean); const rel=parts.slice(-2).join('/');
    store.set('lp:lastRoot',rel)
  }

  addTopbar();
  addBottomNav();
  addSettings();
  enhanceHero();
  enhanceSemantic();
  rememberPage();
})();
