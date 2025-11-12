// js/pulse.js
(function initPulse(){
  const dot = document.getElementById('pulse-dot');
  const txt = document.getElementById('pulse-text');
  if(!dot || !txt) return;

  const es = new EventSource(`${window.API_BASE_URL}/pulse`);
  const throb = () => dot.animate([
    { boxShadow:'0 0 0 0 rgba(94,96,206,.7)' },
    { boxShadow:'0 0 0 10px rgba(94,96,206,0)' }
  ], { duration:600, easing:'ease-out' });

  es.onmessage = ev => {
    try {
      const d = JSON.parse(ev.data);
      if(d.status==='alive'){
        dot.style.background = 'var(--accent)';
        txt.textContent = `alive • ${new Date(d.ts||Date.now()).toLocaleTimeString()}`;
        throb();
      } else {
        dot.style.background = '#888';
        txt.textContent = 'idle…';
      }
    } catch(_){}
  };
  es.onerror = () => { dot.style.background='var(--danger)'; txt.textContent='disconnected'; };
})();
