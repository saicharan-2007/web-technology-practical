(()=>{const out=document.getElementById('out');const b20=document.getElementById("b20");
b20.onclick=()=>out.textContent=`Date: ${new Date().toLocaleDateString()} | √81: ${Math.sqrt(81)} | Random: ${Math.random().toFixed(3)}`;
})();
