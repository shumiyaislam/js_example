// js
// ex1
function showDate(){

  document.getElementById('sd').innerHTML=Date();

}

// ex2
function showDate2(){
  document.getElementById('sdate').innerHTML=Date();

}

// ex3
function showTxt(){
  document.getElementById('stext').innerText="Hello World!";

}

// ex4
function bulbOn(){
  document.getElementById('bulb').src="img/on.gif";

}

function bulbOff(){
  document.getElementById('bulb').src="img/off.gif";

}

// ex5
function changeStyle(){
  document.getElementById('style').style.color="red";

}

// ex6
function showText(){
 document.getElementById('s_h').style.display="block";

}

function hideText(){
  document.getElementById('s_h').style.display="none";

}

// ex7

function dWrite(){

  $num1 = 5;
  $num2 = 2;

  document.write(5 + 2);
}

function wAlert(){

  $num1 = 5;
  $num2 = 5;

  window.alert(5 + 5);
}

function cLog(){

  $num1 = 5;
  $num2 = 3;

  console.log(5 + 3);
}

function wPrint(){
  window.print();
}