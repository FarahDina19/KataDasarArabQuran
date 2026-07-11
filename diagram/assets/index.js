(() => {
  'use strict';
  const cards=[...document.querySelectorAll('.lp-root-card')];
  const search=document.getElementById('rootSearch');
  const count=document.getElementById('resultsCount');
  const empty=document.getElementById('emptyState');
  const filters=[...document.querySelectorAll('.lp-filter')];
  let active='all';
  const norm=s=>String(s||'').toLocaleLowerCase('ms').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  function render(){
    const q=norm(search.value.trim()); let shown=0;
    cards.forEach(card=>{
      const matchesText=!q||norm(card.dataset.search).includes(q);
      const matchesFilter=active==='all'||card.dataset.range===active||card.dataset.category===active;
      const show=matchesText&&matchesFilter;card.hidden=!show;if(show)shown++;
    });
    count.textContent=`${shown} daripada ${cards.length} kata dasar`;
    empty.classList.toggle('show',shown===0);
  }
  search?.addEventListener('input',render);
  filters.forEach(btn=>btn.addEventListener('click',()=>{active=btn.dataset.filter;filters.forEach(b=>b.classList.toggle('active',b===btn));render();}));
  document.getElementById('clearSearch')?.addEventListener('click',()=>{search.value='';active='all';filters.forEach((b,i)=>b.classList.toggle('active',i===0));render();search.focus();});
  document.getElementById('randomRoot')?.addEventListener('click',()=>{const visible=cards.filter(c=>!c.hidden);const chosen=visible[Math.floor(Math.random()*visible.length)]||cards[Math.floor(Math.random()*cards.length)];chosen?.querySelector('a')?.click();});
  const resume=document.getElementById('resumeRoot');
  try{
    const rel=localStorage.getItem('lp:lastRoot');
    if(rel&&resume){resume.disabled=false;resume.addEventListener('click',()=>location.href=rel);}
  }catch(_e){}
  document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search?.focus();}});
  render();
})();
