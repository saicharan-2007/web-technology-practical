(()=>{const out=document.getElementById('out');const b210=document.getElementById("b210");
b210.onclick=()=>{document.documentElement.classList.toggle('dark');localStorage.setItem('wt-theme',document.documentElement.classList.contains('dark')?'dark':'light');out.textContent='Theme preference stored.'};
})();
