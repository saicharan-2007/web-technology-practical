(()=>{const out=document.getElementById('out');const b54=document.getElementById("b54"); const x54=document.getElementById("x54");
b54.onclick=()=>{let a=[...new Set(x54.value.split(',').map(Number))].sort((a,b)=>b-a);out.textContent=a[1]??'Not enough values'};
})();
