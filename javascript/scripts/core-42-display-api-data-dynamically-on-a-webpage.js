(()=>{const out=document.getElementById('out');const b42=document.getElementById("b42");
b42.onclick=async()=>{out.textContent='Loading...';try{let r=await fetch('https://jsonplaceholder.typicode.com/users/1'),d=await r.json();out.textContent=`Name: ${d.name} | Email: ${d.email}`}catch{out.textContent='API request unavailable.'}};
})();
