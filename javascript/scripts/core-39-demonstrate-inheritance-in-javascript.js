(()=>{const out=document.getElementById('out');const b39=document.getElementById("b39");
class Person39{info(){return 'Base Person'}}class Student39 extends Person39{info(){return super.info()+' → Student'}}b39.onclick=()=>out.textContent=new Student39().info();
})();
