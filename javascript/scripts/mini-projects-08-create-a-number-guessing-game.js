(()=>{const out=document.getElementById('out');const b311=document.getElementById("b311"); const guess308=document.getElementById("guess308");
const secret311=7;b311.onclick=()=>{let n=+guess308.value;out.textContent=n===secret311?'Correct!':n<secret311?'Too low':'Too high'};
})();
