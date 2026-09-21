(()=>{const out=document.getElementById('out');const b109=document.getElementById("b109"); const b110=document.getElementById("b110"); const t9=document.getElementById("t9");
let n9=1;b109.onclick=()=>t9.insertAdjacentHTML('beforeend',`<tr><td>Row ${++n9}</td></tr>`);b110.onclick=()=>{if(t9.rows.length>2)t9.deleteRow(-1)};
})();
