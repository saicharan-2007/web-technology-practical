(()=>{const out=document.getElementById('out');const move7=document.getElementById("move7");
let p7=0;document.addEventListener('keydown',e=>{if(e.key==='ArrowRight')p7+=10;if(e.key==='ArrowLeft')p7-=10;move7.style.transform=`translateX(${p7}px)`;out.textContent=`Position: ${p7}px`});
})();
