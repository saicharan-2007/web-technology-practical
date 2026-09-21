(()=>{const out=document.getElementById('out');const b31=document.getElementById("b31"); const list31=document.getElementById("list31"); const todo31=document.getElementById("todo31");
b31.onclick=()=>{let v=todo31.value.trim();if(v){list31.innerHTML+=`<div class='chip' style='margin:4px'>${v}</div>`;todo31.value=''}};
})();
