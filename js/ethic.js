// js/ethic.js
async function loadEthic(){
  const box = document.getElementById('ethic-box');
  if(!box) return;
  try {
    const r = await fetch(`${window.API_BASE_URL}/ethic`);
    const j = await r.json();
    box.textContent = JSON.stringify(j,null,2);
  } catch(e){
    box.textContent = 'Gagal ambil data /ethic';
  }
}
loadEthic(); setInterval(loadEthic, 15000);
