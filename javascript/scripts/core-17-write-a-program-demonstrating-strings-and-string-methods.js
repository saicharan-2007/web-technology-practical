(()=>{const out=document.getElementById('out');const b17=document.getElementById("b17"); const x17=document.getElementById("x17");
b17.onclick=()=>{let s=x17.value;out.textContent=`Upper: ${s.toUpperCase()} | Length: ${s.length} | Trim: ${s.trim()}`};
})();
