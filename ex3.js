var titre=document.getElementById("titre");
var txt=document.getElementById("txt");
var bt=document.getElementById("bt");

bt.onclick=function () {
  titre.textContent=txt.value;
};
