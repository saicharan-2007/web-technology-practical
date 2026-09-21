(()=>{const out=document.getElementById('out');const b50=document.getElementById("b50"); const x50=document.getElementById("x50");
b50.onclick=()=>{let n=+x50.value,s=0;for(let i=1;i<n;i++)if(n%i===0)s+=i;out.textContent=s===n?'Perfect number':'Not perfect'};
})();
