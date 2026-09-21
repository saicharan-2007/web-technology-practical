(()=>{const out=document.getElementById('out');const b7=document.getElementById("b7"); const x7=document.getElementById("x7");
b7.onclick=()=>{let n=Math.max(1,+x7.value),a=0,b=1,s=[];for(let i=0;i<n;i++){s.push(a);[a,b]=[b,a+b]}out.textContent=s.join(', ')};
})();
