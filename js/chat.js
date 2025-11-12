// js/chat.js
(function(){
  const form = document.getElementById('chat-form');
  const input = document.getElementById('chat-input');
  const note = document.getElementById('chat-note');
  if(!form) return;

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const text = (input.value || '').trim();
    if(!text) return;
    const payload = {
      user_id: 'tester-001',
      message: text,
      ui: 'web',
      lang: navigator.language || 'ms',
      context: { page: location.pathname, ts: new Date().toISOString() }
    };
    try {
      const res = await fetch(`${window.API_BASE_URL}/reflect`, {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify(payload)
      });
      if(res.ok){
        note.textContent = '✅ Disimpan ke Folder Jiwa';
        note.style.color = '#a7f3d0';
      } else {
        note.textContent = '❌ Gagal simpan (500?)';
        note.style.color = '#fecaca';
      }
    } catch(_){
      note.textContent = '❌ Ralat rangkaian';
      note.style.color = '#fecaca';
    }
    input.value = '';
  });
})();
