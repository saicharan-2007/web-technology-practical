(()=>{const out=document.getElementById('out');const b49=document.getElementById("b49"); const x49=document.getElementById("x49");
b49.onclick=()=>{let n=+x49.value,s=String(n),p=s.length;out.textContent=[...s].reduce((a,d)=>a+d**p,0)===n?'Armstrong number':'Not Armstrong'};
})();
