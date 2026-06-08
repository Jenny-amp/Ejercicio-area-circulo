let diametro = prompt("Ingresa el diámetro del círculo");
let radio = diametro / 2;
let area = Math.PI * Math.pow(radio, 2);
console.log(area);
window.alert("El área del círculo es: " + area);
document.getElementById("resultado").innerHTML = "El área del círculo es: " + area;