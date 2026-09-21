(()=>{const out=document.getElementById('out');const b315=document.getElementById("b315"); const b316=document.getElementById("b316"); const notes315=document.getElementById("notes315");
b315.onclick=()=>{localStorage.setItem('wt-note',notes315.value);out.textContent='Note saved.'};b316.onclick=()=>notes315.value=localStorage.getItem('wt-note')||'';
})();
