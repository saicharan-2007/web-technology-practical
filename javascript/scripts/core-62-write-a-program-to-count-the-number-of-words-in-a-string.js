(()=>{const out=document.getElementById('out');const b62=document.getElementById("b62"); const x62=document.getElementById("x62");
b62.onclick=()=>out.textContent=x62.value.trim()?x62.value.trim().split(/\s+/).length:0;
})();
