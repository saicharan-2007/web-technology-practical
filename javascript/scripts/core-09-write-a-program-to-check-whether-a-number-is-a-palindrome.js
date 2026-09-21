(()=>{const out=document.getElementById('out');const b9=document.getElementById("b9"); const x9=document.getElementById("x9");
b9.onclick=()=>out.textContent=x9.value===x9.value.split('').reverse().join('')?'Palindrome':'Not palindrome';
})();
