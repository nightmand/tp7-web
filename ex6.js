var items=document.getElementsByTagName("li");

function modifier() {
  var v=prompt("nouvelle valeur:", this.textContent);
  if (v!=null && v.trim()!="") {
    this.textContent=v;
  }
}

for (var i=0; i<items.length; i++) {
  items[i].onclick=modifier;
}
