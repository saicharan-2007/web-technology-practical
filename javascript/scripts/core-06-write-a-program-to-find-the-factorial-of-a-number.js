(()=>{const out=document.getElementById('out');const b6=document.getElementById("b6"); const x6=document.getElementById("x6");
b6.onclick=()=>{let n=Math.max(0,+x6.value),r=1;for(let i=2;i<=n;i++)r*=i;out.textContent=r};
})();
