(()=>{const out=document.getElementById('out');const b317=document.getElementById("b317"); const len317=document.getElementById("len317"); const up317=document.getElementById("up317");
b317.onclick=()=>{let n=Math.max(4,+len317.value||12),c='abcdefghijklmnopqrstuvwxyz0123456789';if(up317.checked)c+='ABCDEFGHIJKLMNOPQRSTUVWXYZ';let s='';for(let i=0;i<n;i++)s+=c[Math.floor(Math.random()*c.length)];out.textContent=s};
})();
