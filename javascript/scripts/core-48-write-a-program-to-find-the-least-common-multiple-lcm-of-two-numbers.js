(()=>{const out=document.getElementById('out');const a48=document.getElementById("a48"); const b48=document.getElementById("b48"); const c48=document.getElementById("c48");
function g48(a,b){while(b)[a,b]=[b,a%b];return a}b48.onclick=()=>{let a=+a48.value,b=+c48.value;out.textContent=Math.abs(a*b)/g48(a,b)};
})();
