(()=>{const out=document.getElementById('out');const b40=document.getElementById("b40");
const wait40=m=>new Promise(r=>setTimeout(r,m));b40.onclick=async()=>{out.textContent='Waiting...';await wait40(500);out.textContent='Promise resolved with async/await.'};
})();
