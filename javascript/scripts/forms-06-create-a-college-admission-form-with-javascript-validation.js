(()=>{const out=document.getElementById('out');const adm106=document.getElementById("adm106"); const b106=document.getElementById("b106"); const score106=document.getElementById("score106");
b106.onclick=()=>out.textContent=adm106.value&&score106.value!==''?'Admission data valid':'Enter all required data';
})();
