(()=>{const out=document.getElementById('out');const drag8=document.getElementById("drag8"); const drop8=document.getElementById("drop8");
drag8.ondragstart=e=>e.dataTransfer.setData('text','x');drop8.ondragover=e=>e.preventDefault();drop8.ondrop=e=>{e.preventDefault();out.textContent='Dropped successfully.'};
})();
