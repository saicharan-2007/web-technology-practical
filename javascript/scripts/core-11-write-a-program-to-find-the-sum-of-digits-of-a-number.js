(()=>{const out=document.getElementById('out');const b11=document.getElementById("b11"); const x11=document.getElementById("x11");
b11.onclick=()=>out.textContent=x11.value.replace('-','').split('').reduce((a,b)=>a+Number(b),0);
})();
