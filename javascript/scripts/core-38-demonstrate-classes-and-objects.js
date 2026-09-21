(()=>{const out=document.getElementById('out');const b38=document.getElementById("b38");
class Student38{constructor(n,c){this.name=n;this.course=c}info(){return `${this.name} — ${this.course}`}}b38.onclick=()=>out.textContent=new Student38('Saicharan','SCDS').info();
})();
