(()=>{const out=document.getElementById('out');const email101=document.getElementById("email101"); const f101=document.getElementById("f101"); const name101=document.getElementById("name101");
f101.onsubmit=e=>{e.preventDefault();out.textContent=name101.value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email101.value)?'Valid registration':'Please enter valid details'};
})();
