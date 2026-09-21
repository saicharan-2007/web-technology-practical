(()=>{const out=document.getElementById('out');const b61=document.getElementById("b61"); const x61=document.getElementById("x61");
b61.onclick=()=>{let s=x61.value.toLowerCase(),v=(s.match(/[aeiou]/g)||[]).length,c=(s.match(/[a-z]/g)||[]).length-v;out.textContent=`Vowels: ${v} | Consonants: ${c}`};
})();
