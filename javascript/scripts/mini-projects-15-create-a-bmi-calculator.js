(()=>{const out=document.getElementById('out');const b318=document.getElementById("b318"); const h318=document.getElementById("h318"); const w318=document.getElementById("w318");
b318.onclick=()=>{let h=+h318.value,w=+w318.value,b=w/(h*h);out.textContent=`BMI: ${b.toFixed(1)}`};
})();
