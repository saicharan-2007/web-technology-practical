(()=>{const out=document.getElementById('out');const b60=document.getElementById("b60"); const x60=document.getElementById("x60");
b60.onclick=()=>out.textContent=x60.value===x60.value.split('').reverse().join('')?'Palindrome':'Not palindrome';
})();
