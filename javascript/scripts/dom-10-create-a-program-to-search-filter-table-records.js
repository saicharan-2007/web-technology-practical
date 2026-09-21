(()=>{const out=document.getElementById('out');const f10=document.getElementById("f10");
f10.oninput=()=>document.querySelectorAll('.r10').forEach(x=>x.style.display=x.textContent.toLowerCase().includes(f10.value.toLowerCase())?'inline-flex':'none');
})();
