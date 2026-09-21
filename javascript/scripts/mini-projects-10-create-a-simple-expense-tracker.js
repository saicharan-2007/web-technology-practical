(()=>{const out=document.getElementById('out');const b312=document.getElementById("b312"); const cat310=document.getElementById("cat310"); const exp310=document.getElementById("exp310"); const tot310=document.getElementById("tot310");
let total310=0;b312.onclick=()=>{total310+=+exp310.value||0;tot310.textContent='Total: ₹'+total310.toFixed(2)};
})();
