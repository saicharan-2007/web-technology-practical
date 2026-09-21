(()=>{const out=document.getElementById('out');const b18=document.getElementById("b18");
b18.onclick=()=>{let a=[1,2,3,4];out.textContent=`map: ${a.map(x=>x*2)} | filter: ${a.filter(x=>x%2===0)} | reduce: ${a.reduce((s,x)=>s+x,0)}`};
})();
