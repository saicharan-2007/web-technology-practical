(()=>{const out=document.getElementById('out');const b36=document.getElementById("b36");
b36.onclick=()=>{let name='Saicharan';const course='Web Technology';const student={name,course};const {name:n,course:c}=student;out.textContent=`${n} studies ${c}`};
})();
