//Create a function that grabs the number of snacks from the input 
// and tells you to stop that many times

document.getElementById("help").addEventListener ("click",comer);

function comer() {
    let numeroDeComida= document.querySelector("input").value;
    let comidaNumeral=Number(numeroDeComida);
    document.querySelector("#stops").innerText = " "

    for(let i=1; i<= comidaNumeral ; i++){
        document.querySelector("#stops").innerText += "STOP!"

    }


}

comer()