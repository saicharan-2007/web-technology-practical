(()=>{const out=document.getElementById('out');const b105=document.getElementById("b105"); const fb105=document.getElementById("fb105");
b105.onclick=()=>out.textContent=fb105.value.trim()?'Feedback submitted':'Feedback is required';
})();
