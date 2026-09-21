(()=>{const out=document.getElementById('out');const b16=document.getElementById("b16"); const x16=document.getElementById("x16");
const square16=n=>n*n;b16.onclick=()=>out.textContent=square16(+x16.value);
})();
