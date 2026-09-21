(()=>{const out=document.getElementById('out');const b4=document.getElementById("b4"); const x4=document.getElementById("x4");
b4.onclick=()=>out.textContent=(+x4.value)%2===0?'Even':'Odd';
})();
