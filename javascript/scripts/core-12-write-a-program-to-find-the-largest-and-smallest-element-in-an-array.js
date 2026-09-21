(()=>{const out=document.getElementById('out');const b12=document.getElementById("b12"); const x12=document.getElementById("x12");
b12.onclick=()=>{let a=x12.value.split(',').map(Number);out.textContent=`Smallest: ${Math.min(...a)} | Largest: ${Math.max(...a)}`};
})();
