(()=>{const out=document.getElementById('out');const b301=document.getElementById("b301"); const b302=document.getElementById("b302"); const ca=document.getElementById("ca"); const calcDisplay=document.getElementById("calcDisplay"); const cb=document.getElementById("cb"); const cop=document.getElementById("cop");
let expr='';b301.onclick=()=>{let a=+ca.value,b=+cb.value,o=cop.value,r=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:b?a/b:'Cannot divide by zero';calcDisplay.textContent=r};b302.onclick=()=>calcDisplay.textContent='0';
})();
