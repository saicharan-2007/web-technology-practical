(()=>{const out=document.getElementById('out');const del6=document.getElementById("del6");
del6.onclick=e=>{if(e.target.tagName==='BUTTON')out.textContent=`Event delegated from ${e.target.textContent}`};
})();
