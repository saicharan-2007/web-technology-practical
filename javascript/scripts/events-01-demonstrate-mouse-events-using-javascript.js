(()=>{const out=document.getElementById('out');const ev1=document.getElementById("ev1");
['click','dblclick','mouseover','mouseout','mousedown','mouseup','mousemove'].forEach(e=>ev1.addEventListener(e,()=>out.textContent=`Mouse event: ${e}`));
})();
