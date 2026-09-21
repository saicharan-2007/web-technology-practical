(()=>{const out=document.getElementById('out');const b63=document.getElementById("b63"); const x63=document.getElementById("x63");
b63.onclick=()=>{let m={};for(let c of x63.value)m[c]=(m[c]||0)+1;out.textContent=JSON.stringify(m)};
})();
