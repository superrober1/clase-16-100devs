// *Variables*
// Create a variable and console log the value

let num1 = 10
console.log(num1)

// Create a variable, add 10 to it, and alert the value

let num2 = 5
console.log(10 + num2)

// *Functions*
// Create a function that subtracts 4 numbers and alerts the difference

let num3=1
let num4=1

function subtraction(){
    let resultante= (num1-num2-num3-num4)
    alert(resultante)
}




// Create a function that divides one number by another and returns the remainder

function division(n1,n2){

    return n1 % n2
}

console.log(division(15,3))

// *Conditionals*
// Create a function that adds two numbers and if the sum is greater than 50 alert Jumanji


let numero1= 2
let numero2= 3
let numero3= 3

let resultanteFinal= numero1 + numero2

function suma(){

if (resultanteFinal > 50){
    alert("jumanji");
} else {

    alert("fracaso")
}
}
suma()


// Create a function that multiplys three numbers and if the product is divisible by 3 alert ZEBRA

/*
let numero4= 5
let numero5= 3
let numero6= 1

let resultanteFinal2= numero4*numero5*numero6
let modulus = resultanteFinal2 % 3

function multy(){

if (modulus === 0){
    alert("zebra");
}
}
multy()

*/
//*Loops*
//Create a function that takes in a word and a number. Console log the word 
// x times where x was the number passed in



function loops(palabra,numero){
   
    for(let i=1; i<= numero ; i++){
        document.getElementById("gritar").innerText += palabra
    }

}

loops(" pleno",10)