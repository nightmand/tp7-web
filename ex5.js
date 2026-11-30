var nl=document.getElementById("nl");
var nc=document.getElementById("nc");
var zone=document.getElementById("zone");
var bt=document.getElementById("bt");

bt.onclick=function () {
  var lignes=Number(nl.value);
  var colonnes=Number(nc.value);
  if (isNaN(lignes) || isNaN(colonnes) || lignes<1 || colonnes<1) {
    alert("tape des chiffres (1 wella aktar)");
    return;
  }

  var html="<table border='1'>";
  for (var x=0; x<lignes; x++) {
    html=html + "<tr>";
    for (var y=0; y<colonnes; y++) {
      html=html + "<td>cell en ligne " + x + ", colonne " + y + "</td>";
    }
    html=html + "</tr>";
  }
  html=html + "</table>";

  zone.innerHTML=html;
};
