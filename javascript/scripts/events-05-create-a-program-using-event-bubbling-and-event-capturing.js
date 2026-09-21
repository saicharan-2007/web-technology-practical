(()=>{const out=document.getElementById('out');const inner5=document.getElementById("inner5"); const outer5=document.getElementById("outer5");
outer5.addEventListener('click',()=>out.textContent+=' → bubbling to outer');inner5.addEventListener('click',()=>out.textContent='inner target');outer5.addEventListener('click',()=>out.textContent+=' → capture',true);
})();
