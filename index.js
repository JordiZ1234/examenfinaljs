let frase = document.querySelector("#frase")
let resultado = document.querySelector("#resultado")
let semana = document.querySelector("#semana")



function frasedeldia(){
    resultado.innerHTML = semana.value + frase.value
}

// ejercicio 1 que se muestre a tiempo real

frase.addEventListener("input", frasedeldia)

// ejercicio 2 que funcione el select

semana.addEventListener("change", frasedeldia)

