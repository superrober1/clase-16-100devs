//Create a conditonal that checks their age





let boton= document.querySelector("h1");
boton.addEventListener("click",revisar);


//If under 16, tell them they can not drive

function revisar(){


let edad = document.getElementById("danceDanceRevolution").value; 
let edad2 = Number(edad);
let parrafo = document.querySelector("p");

if (edad2 < 16){ parrafo.textContent = "NO PUEDES CONDUCIR!!" }
//If under 18, tell them they can't hate from outside the club, because they can't even get in
 else if (edad2<18){ parrafo.textContent = "ODIA AFUERA DEL CLUB!!" }
//If under 21, tell them they can not drink
else if (edad2<21){ parrafo.textContent = "NO PUEDES BEBER!!" }
//If under 25, tell them they can not rent cars affordably
else if (edad2<25){ parrafo.textContent = "NO PUEDES ALQUILAR CARRO" }
//If under 30, tell them they can not rent fancy cars affordably
else if (edad2<30){ parrafo.textContent = "NO PUEDES PAGAR CARRO FINO" }
//If under over 30, tell them there is nothing left to look forward too
else if (edad2 < 30 || edad2>30){ parrafo.textContent = "NO PUEDES ESPERAR NADA" }

}









//--- Harder
//On click of the h1
//Take the value from the input
//Place the result of the conditional in the paragraph
