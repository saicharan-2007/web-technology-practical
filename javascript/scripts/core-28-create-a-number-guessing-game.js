(()=>{const out=document.getElementById('out');const b28=document.getElementById("b28"); const x28=document.getElementById("x28");
const secret28=7;b28.onclick=()=>{let n=+x28.value;out.textContent=n===secret28?'Correct!':n<secret28?'Too low':'Too high'};
})();
