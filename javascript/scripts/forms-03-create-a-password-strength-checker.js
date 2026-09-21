(()=>{const out=document.getElementById('out');const pass103=document.getElementById("pass103"); const str103=document.getElementById("str103");
pass103.oninput=()=>{let s=pass103.value,score=(s.length>=8)+(/[A-Z]/.test(s))+(/[0-9]/.test(s))+(/[!@#$%^&*]/.test(s));str103.textContent='Strength: '+['Very weak','Weak','Medium','Strong','Very strong'][score]};
})();
