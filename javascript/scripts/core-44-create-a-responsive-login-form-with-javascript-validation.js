(()=>{const out=document.getElementById('out');const b44=document.getElementById("b44"); const p44=document.getElementById("p44"); const u44=document.getElementById("u44");
b44.onclick=()=>out.textContent=u44.value&&p44.value.length>=8?'Login details valid.':'Invalid login details.';
})();
