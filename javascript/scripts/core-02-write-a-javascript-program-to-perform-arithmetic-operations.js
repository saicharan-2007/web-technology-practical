(()=>{const out=document.getElementById('out');const b2=document.getElementById("b2"); const x2=document.getElementById("x2");
b2.onclick=()=>{let a=+x2.value,b=+document.querySelectorAll('#output input')[1].value;out.textContent=`+ ${a+b} | − ${a-b} | × ${a*b} | ÷ ${b?a/b:'undefined'}`};
})();
