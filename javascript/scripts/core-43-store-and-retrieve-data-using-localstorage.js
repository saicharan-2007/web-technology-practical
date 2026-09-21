(()=>{const out=document.getElementById('out');const b43=document.getElementById("b43"); const b430=document.getElementById("b430"); const u43=document.getElementById("u43");
b43.onclick=()=>{localStorage.setItem('wt-user',u43.value);out.textContent='Saved.'};b430.onclick=()=>out.textContent=localStorage.getItem('wt-user')||'No saved value.';
})();
