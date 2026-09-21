(()=>{const out=document.getElementById('out');const ci14=document.getElementById("ci14"); const co14=document.getElementById("co14"); const st14=document.getElementById("st14");
const data14={India:{states:['Tamil Nadu','Telangana'],cities:['Chennai','Hyderabad']},USA:{states:['California','Texas'],cities:['Los Angeles','Austin']}};co14.onchange=()=>{st14.innerHTML='';ci14.innerHTML='';data14[co14.value].states.forEach(v=>st14.add(new Option(v,v)));data14[co14.value].cities.forEach(v=>ci14.add(new Option(v,v)))};
})();
