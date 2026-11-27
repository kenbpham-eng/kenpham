// shared.js - Shared scripts for Ken Pham portfolio

// Back to Top button logic
export function initBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  function toggleBtn() {
    if(window.scrollY > 300) { btn.style.display = 'flex'; btn.style.opacity = '1'; } else { btn.style.opacity = '0'; setTimeout(()=>{btn.style.display='none';},200); }
  }
  window.addEventListener('scroll', toggleBtn);
  btn.addEventListener('click', ()=>{ window.scrollTo({top:0,behavior:'smooth'}); btn.blur(); });
  btn.addEventListener('keydown', e=>{ if(e.key==='Enter'||e.key===' '){ e.preventDefault(); window.scrollTo({top:0,behavior:'smooth'}); btn.blur(); }});
}


// Call these in your page scripts as needed:
// import { initBackToTop } from '/scripts/shared.js';
// initBackToTop();
