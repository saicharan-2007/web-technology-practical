(()=>{const out=document.getElementById('out');const b10=document.getElementById("b10"); const x10=document.getElementById("x10");
b10.onclick=()=>out.textContent=x10.value.split('').reverse().join('');
})();
