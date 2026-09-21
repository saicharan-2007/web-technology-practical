(()=>{const out=document.getElementById('out');const b307=document.getElementById("b307"); const task305=document.getElementById("task305"); const todo305=document.getElementById("todo305");
b307.onclick=()=>{let v=task305.value.trim();if(v){todo305.innerHTML+=`<div class='row' style='margin-top:6px'><span class='chip'>${v}</span><button class='btn' onclick='this.parentElement.remove()'>Delete</button></div>`;task305.value=''}};
})();
