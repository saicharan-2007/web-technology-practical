(()=>{const out=document.getElementById('out');const b65=document.getElementById("b65"); const x65=document.getElementById("x65");
b65.onclick=()=>out.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x65.value)?'Valid email':'Invalid email';
})();
