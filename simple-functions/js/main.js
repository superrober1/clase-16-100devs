//---Easy

let num1=10
let num2=10
let num3=2
let num4=2


//create a function that subtracts two numbers and alerts the difference
function resta(){
    resultado = num1-num2;
    alert(resultado);
}

//create a function that divides three numbers and console logs the quotient

function cociente(){
    resultado = (num1/num2)/num3;
    alert(resultado);
}

//create a function that multiplys three numbers and returns the product

function multiplicacion(){
    resultado = num1*num2*num3;
    alert(resultado);
}


//---Medium
//create a function that takes in three numbers. Add the first two numbers and 
// return the remainder of dividing the sum of the first two numbers by the third 
// number

function multiplicacionPlena(){
    resultado1 = (num1+num2)
    resultado2 = (resultado1%num3)
    alert(resultado2);
}



//---Hard
//create a function that takes in 4 numbers. Multiply the first two numbers. 
// If the product is greater than 100 add the sum of the last two numbers and 
// console log the value. If the product is less that 100, subtract the difference 
// of the last two numbers and console log the value. If the product is 100, 
// multiply the first three numbers together and alert the remainder of dividing 
// the fourth number

function final(){
    resultado1 = (num1*num2)
    
if (resultado1>100){


    alert(resultado1+(num3+num4))}


else if(resultado1<100){

    alert(resultado1-(num3-num4)) 
}   

else if (resultado1=100){

    alert ((num1*num2*num3)/num4)
}
}
