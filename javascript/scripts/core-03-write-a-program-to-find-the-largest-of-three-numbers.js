(()=>{const out=document.getElementById('out');const a3=document.getElementById("a3"); const b3=document.getElementById("b3"); const c3=document.getElementById("c3"); const d3=document.getElementById("d3");
b3.onclick=()=>out.textContent=Math.max(+a3.value,+c3.value,+d3.value);
})();
