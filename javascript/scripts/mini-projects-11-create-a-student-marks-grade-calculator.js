(()=>{const out=document.getElementById('out');const b313=document.getElementById("b313"); const m311a=document.getElementById("m311a"); const m311b=document.getElementById("m311b"); const m311c=document.getElementById("m311c");
b313.onclick=()=>{let a=[+m311a.value,+m311b.value,+m311c.value],avg=a.reduce((x,y)=>x+y,0)/a.length;out.textContent=`Average: ${avg.toFixed(2)} | Grade: ${avg>=90?'A+':avg>=80?'A':avg>=70?'B':'C'}`};
})();
