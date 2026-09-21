(()=>{const out=document.getElementById('out');const b5=document.getElementById("b5"); const x5=document.getElementById("x5");
b5.onclick=()=>{let n=+x5.value;out.textContent=n>0?'Positive':n<0?'Negative':'Zero'};
})();
