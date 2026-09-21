(()=>{const out=document.getElementById('out');const b14=document.getElementById("b14"); const x14=document.getElementById("x14");
b14.onclick=()=>{let a=x14.value.split(',').map(Number),s=a.reduce((a,b)=>a+b,0);out.textContent=`Sum: ${s} | Average: ${(s/a.length).toFixed(2)}`};
})();
