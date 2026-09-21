(()=>{const out=document.getElementById('out');const amt319=document.getElementById("amt319"); const b319=document.getElementById("b319"); const from319=document.getElementById("from319"); const to319=document.getElementById("to319");
b319.onclick=async()=>{out.textContent='Loading...';try{let a=+amt319.value||0,r=await fetch(`https://api.frankfurter.app/latest?amount=${a}&from=${from319.value}&to=${to319.value}`),d=await r.json();out.textContent=JSON.stringify(d.rates)}catch{out.textContent='Currency API unavailable.'}};
})();
