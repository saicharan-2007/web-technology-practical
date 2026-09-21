(()=>{const out=document.getElementById('out');const b35=document.getElementById("b35"); const cd35=document.getElementById("cd35"); const x35=document.getElementById("x35");
let cdv35;b35.onclick=()=>{let n=+x35.value||10;clearInterval(cdv35);cd35.textContent=n;cdv35=setInterval(()=>{cd35.textContent=--n;if(n<=0){clearInterval(cdv35);cd35.textContent='Done!'}},1000)};
})();
