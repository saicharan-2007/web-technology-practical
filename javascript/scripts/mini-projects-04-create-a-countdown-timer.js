(()=>{const out=document.getElementById('out');const b306=document.getElementById("b306"); const cd304=document.getElementById("cd304"); const sec304=document.getElementById("sec304");
let ti304;b306.onclick=()=>{let n=+sec304.value||10;clearInterval(ti304);cd304.textContent=n;ti304=setInterval(()=>{cd304.textContent=--n;if(n<=0){clearInterval(ti304);cd304.textContent='Time up!'}},1000)};
})();
