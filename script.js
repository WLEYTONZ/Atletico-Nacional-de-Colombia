const tituloprincipal = document.getElementById('titulo-principal')
function cambiarcolortitulo(){
    const coloractual =tituloprincipal.style.color;

    if (coloractual === 'rgb(0, 128, 0)'){
        tituloprincipal.style.color = '#ff1e00';
    } else{
        tituloprincipal.style.color = '#008000';
    }
}
tituloprincipal.addEventListener('click', cambiarcolortitulo)
console.log('script JavaScript cargado correctamente.');

const nombreclub = "Atletico Nacional";
let aniofundacion = 1947;
let escampeonactual = true
let tituloscopalibertadores;
tituloscopalibertadores = 2;
console.log("nombre del club", nombreclub);
console.log("año de fundacion", aniofundacion);
console.log("¿es campeon actual?", escampeonactual);
console.log("titulos de copa libertadores", tituloscopalibertadores);
aniofundacion = 1948;
console.log("año de fundacion actualizado", aniofundacion);

let a = 10;
let b = 5;
let suma = a + b;
let resta = a - b;
console.log("suma", suma, "resta", resta);

let edad = 30;
let esadulto = edad >=18;
let soniguales = (5 == '5');
let sonestrictamenteiguales = (5 ==='5');
console.log(" es adulto", esadulto);
console.log("5 == '5':", soniguales);
console.log("5 === '5':", sonestrictamenteiguales);

//operadores logicos
let tienecarnet = true;
let tienedinero = false;
let puedeentrar = tienecarnet && tienedinero;
let puedesalir = tienecarnet || tienedinero;
console.log("puede entrar", puedeentrar);
console.log("puede salir", puedesalir);

//condicionales (if,else if, else)

let golesnacional = 2;
let golesrival = 1;

console.log("----condicionales-----");



const tituloslocales = 18
if (tituloslocales >= 20){
    console.log("!que grande! tienes mas de 20 titulos locales");
} else if (tituloslocales <=15){
    console.log("!un campeon consolidado con al menos 15 titulos locales");
} else {
    console.log("aun no eres un equipo con al menos 15 titulos");
}