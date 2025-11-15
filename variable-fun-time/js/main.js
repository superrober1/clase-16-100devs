//--- Easy
//create a variable and assign it a number

let numero = 40

//minus 10 from that number

numero -= 30

//print that number to the console

console.log("el resultado es" + "   " + numero)


//--- Medium
//create a variable that holds a value from the input

let input= document.getElementById('danceDanceRevolution').value

//add 25 to that number

let input2=parseFloat(input)
input2 += 25

//alert that number

console.log(input2)

//--- Hard
//create a variable that holds the h1

let aplastar= document.querySelector('h1'); 

//add an event listener to that element that console logs the sum of the two previous variables

aplastar.addEventListener('click', suma);

function suma(){
    console.log(numero+input2);

}