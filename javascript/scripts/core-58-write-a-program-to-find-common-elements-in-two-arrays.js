(()=>{const out=document.getElementById('out');const a58=document.getElementById("a58"); const b58=document.getElementById("b58"); const c58=document.getElementById("c58");
b58.onclick=()=>{let b=new Set(c58.value.split(',').map(s=>s.trim()));out.textContent=a58.value.split(',').map(s=>s.trim()).filter(v=>b.has(v)).join(', ')};
})();
