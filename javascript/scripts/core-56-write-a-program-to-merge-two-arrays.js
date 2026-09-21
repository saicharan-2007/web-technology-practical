(()=>{const out=document.getElementById('out');const a56=document.getElementById("a56"); const b56=document.getElementById("b56"); const c56=document.getElementById("c56");
b56.onclick=()=>out.textContent=a56.value.split(',').concat(c56.value.split(',')).map(s=>s.trim()).join(', ');
})();
