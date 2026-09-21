(()=>{const out=document.getElementById('out');const a46=document.getElementById("a46"); const b46=document.getElementById("b46"); const c46=document.getElementById("c46");
b46.onclick=()=>{[a46.value,c46.value]=[c46.value,a46.value];out.textContent=`A: ${a46.value} | B: ${c46.value}`};
})();
