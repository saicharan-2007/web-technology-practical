(()=>{const out=document.getElementById('out');const b30=document.getElementById("b30"); const e30=document.getElementById("e30"); const n30=document.getElementById("n30"); const p30=document.getElementById("p30"); const pw30=document.getElementById("pw30");
b30.onclick=()=>out.textContent=n30.value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e30.value)&&/^\d{10}$/.test(p30.value)&&pw30.value.length>=8?'All valid':'Please correct the fields';
})();
