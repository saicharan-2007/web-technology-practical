(()=>{const out=document.getElementById('out');const b104=document.getElementById("b104"); const c104=document.getElementById("c104"); const p104=document.getElementById("p104");
b104.onclick=()=>out.textContent=p104.value===c104.value?'Passwords match':'Passwords do not match';
})();
