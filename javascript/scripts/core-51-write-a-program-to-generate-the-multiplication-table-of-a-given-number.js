(()=>{const out=document.getElementById('out');const b51=document.getElementById("b51"); const x51=document.getElementById("x51");
b51.onclick=()=>{let n=+x51.value;out.textContent=Array.from({length:10},(_,i)=>`${n} × ${i+1} = ${n*(i+1)}`).join('\n')};
})();
