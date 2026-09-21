(()=>{const out=document.getElementById('out');const a27=document.getElementById("a27"); const b27=document.getElementById("b27"); const c27=document.getElementById("c27"); const o27=document.getElementById("o27");
b27.onclick=()=>{let a=+a27.value,b=+c27.value,o=o27.value;out.textContent=o==='+'?a+b:o==='-'?a-b:o==='*'?a*b:b?a/b:'Undefined'};
})();
