(()=>{const out=document.getElementById('out');const b102=document.getElementById("b102"); const pass102=document.getElementById("pass102"); const user102=document.getElementById("user102");
b102.onclick=()=>out.textContent=user102.value&&pass102.value.length>=8?'Login valid':'Invalid credentials';
})();
