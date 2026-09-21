(()=>{const out=document.getElementById('out');const ev3=document.getElementById("ev3"); const ev3i=document.getElementById("ev3i");
ev3i.onfocus=()=>out.textContent='focus';ev3i.onblur=()=>out.textContent='blur';ev3i.onchange=()=>out.textContent='change';ev3.onsubmit=e=>{e.preventDefault();out.textContent='submit'};
})();
