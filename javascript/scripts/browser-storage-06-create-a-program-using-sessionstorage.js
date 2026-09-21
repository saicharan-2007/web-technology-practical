(()=>{const out=document.getElementById('out');const b207=document.getElementById("b207"); const b208=document.getElementById("b208"); const ss207=document.getElementById("ss207");
b207.onclick=()=>{sessionStorage.setItem('wt-temp',ss207.value);out.textContent='Saved in sessionStorage.'};b208.onclick=()=>out.textContent=sessionStorage.getItem('wt-temp')||'No session data';
})();
