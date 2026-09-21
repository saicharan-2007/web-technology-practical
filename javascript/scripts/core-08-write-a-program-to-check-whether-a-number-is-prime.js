(()=>{const out=document.getElementById('out');const b8=document.getElementById("b8"); const x8=document.getElementById("x8");
b8.onclick=()=>{let n=+x8.value,p=n>1;for(let i=2;i*i<=n;i++)if(n%i===0)p=false;out.textContent=p?'Prime':'Not prime'};
})();
