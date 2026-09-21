(()=>{const out=document.getElementById('out');const ev2=document.getElementById("ev2");
['keydown','keyup'].forEach(e=>ev2.addEventListener(e,x=>out.textContent=`${e}: ${x.key}`));
})();
