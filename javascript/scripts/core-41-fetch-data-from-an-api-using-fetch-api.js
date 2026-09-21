(()=>{const out=document.getElementById('out');const b41=document.getElementById("b41");
b41.onclick=async()=>{out.textContent='Fetching...';try{let r=await fetch('https://jsonplaceholder.typicode.com/todos/1');out.textContent=JSON.stringify(await r.json())}catch{out.textContent='API request unavailable.'}};
})();
