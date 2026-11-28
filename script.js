var display = document.getElementById("display");

function getNumber(input){
   display.value += input;
}
function clearDisplay(){
    display.value = "";
}
function answer() {
    display.value = eval(display.value);
}
function squareRoot(){
    display.value = Math.sqrt(display.value);
}
function square(){
display.value = display.value * display.value;
}
function sin(){
    display.value = Math.sin(display.value * Math.PI / 180);
}
function cos(){
    display.value = Math.cos(display.value * Math.PI / 180);
}

function tan(){
    display.value = Math.tan(display.value * Math.PI / 180);
}

function log(){
    display.value = Math.log10(display.value);
}