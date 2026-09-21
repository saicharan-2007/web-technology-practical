(()=>{const out=document.getElementById('out');const b57=document.getElementById("b57"); const x57=document.getElementById("x57");
b57.onclick=()=>{let m={};x57.value.split(',').map(s=>s.trim()).forEach(v=>m[v]=(m[v]||0)+1);out.textContent=JSON.stringify(m)};
})();
