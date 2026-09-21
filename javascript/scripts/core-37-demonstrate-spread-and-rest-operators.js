(()=>{const out=document.getElementById('out');const b37=document.getElementById("b37");
const sum37=(...a)=>a.reduce((s,n)=>s+n,0);b37.onclick=()=>out.textContent=`Merged: ${[1,2,...[3,4]].join(', ')} | Sum: ${sum37(1,2,3,4)}`;
})();
