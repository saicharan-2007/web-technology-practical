(()=>{const out=document.getElementById('out');const b205=document.getElementById("b205"); const b206=document.getElementById("b206"); const ls205=document.getElementById("ls205");
b205.onclick=()=>{localStorage.setItem('wt-user',ls205.value);out.textContent='Saved.'};b206.onclick=()=>out.textContent=localStorage.getItem('wt-user')||'No saved value';
})();
