(()=>{const out=document.getElementById('out');const b209=document.getElementById("b209");
let cart209=0;b209.onclick=()=>{localStorage.setItem('wt-cart',String(++cart209));out.textContent=`Items in cart: ${cart209}`};
})();
