(()=>{const out=document.getElementById('out');const clock26=document.getElementById("clock26");
setInterval(()=>clock26.textContent=new Date().toLocaleTimeString(),1000);
})();
