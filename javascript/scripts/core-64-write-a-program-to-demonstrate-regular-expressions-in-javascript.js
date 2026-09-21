(()=>{const out=document.getElementById('out');const b64=document.getElementById("b64"); const x64=document.getElementById("x64");
b64.onclick=()=>out.textContent=/^[A-Za-z]+$/.test(x64.value)?'Only alphabets':'Non-alphabet characters found';
})();
