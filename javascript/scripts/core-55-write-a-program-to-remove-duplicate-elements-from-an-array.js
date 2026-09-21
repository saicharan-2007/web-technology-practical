(()=>{const out=document.getElementById('out');const b55=document.getElementById("b55"); const x55=document.getElementById("x55");
b55.onclick=()=>out.textContent=[...new Set(x55.value.split(',').map(s=>s.trim()))].join(', ');
})();
