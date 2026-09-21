(()=>{const out=document.getElementById('out');const b29=document.getElementById("b29"); const e29=document.getElementById("e29");
b29.onclick=()=>out.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e29.value)?'Valid email':'Invalid email';
})();
