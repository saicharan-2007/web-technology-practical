(()=>{const out=document.getElementById('out');const b13=document.getElementById("b13"); const x13=document.getElementById("x13");
b13.onclick=()=>out.textContent=x13.value.split(',').map(Number).sort((a,b)=>a-b).join(', ');
})();
