var par=document.getElementById("par");

function ajout() {
  par.textContent=par.textContent + this.value + " ";
}

document.getElementById("b1").onclick=ajout;
document.getElementById("b2").onclick=ajout;
document.getElementById("b3").onclick=ajout;
