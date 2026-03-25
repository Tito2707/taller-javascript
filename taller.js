// 1. VARIABLES

// Ejercicio 1.1
var nombre = "Daniel";
console.log(nombre);

nombre = "Juan";
console.log(nombre);

// Ejercicio 1.2
const apellido = "Beltran";
// apellido = "Gomez"; // Esto da error porque const no permite cambiar el valor después de asignarlo

// Ejercicio 1.3
if (false) {
  let edad = 20;
}
// console.log(edad); // Da error porque la variable solo existe dentro del bloque if

// 2. TIPOS DE DATOS

// Ejercicio 2.1
let texto = "Hola";
let numero = 10;
let booleano = true;
let nulo = null;
let indefinido;

console.log(typeof texto);
console.log(typeof numero);
console.log(typeof booleano);
console.log(typeof nulo);
console.log(typeof indefinido);

// Ejercicio 2.2
let persona = {
  nombre: "Daniel",
  edad: 20
};

let hobbies = ["futbol", "gaming", "diseño"];

console.log(typeof persona); // es un objeto
console.log(typeof hobbies); // también es un objeto

// 3. CONVERSIÓN DE TIPOS

// Ejercicio 3.1
let numero1 = 10;
let numero2 = "5";

console.log(numero1 + numero2); // se vuelve string y concatena
console.log(numero1 * numero2); // aquí sí los convierte a número

// Ejercicio 3.2
console.log(String(25));
console.log(Number("100"));
console.log(Boolean(""));
console.log(Boolean("hola"));


// 4. OPERADORES Y LÓGICA

// Ejercicio 4.1
console.log(10 === "10"); // false
console.log(10 == "10");  // true
// === compara también el tipo, == solo el valor

// Ejercicio 4.2
let num = 7;

if (num % 2 === 0) {
  console.log("Es par");
} else {
  console.log("Es impar");
}

// Ejercicio 4.3
for (let i = 1; i <= 5; i++) {
  console.log(i);
}

// Ejercicio 4.4
try {
  throw new Error("Este es un error.");
} catch (error) {
  console.log("Ocurrió un error");
}

// 5. FUNCIONES

// Ejercicio 5.1
function multiplicar(a, b) {
  return a * b;
}

console.log(multiplicar(2, 3));

// Ejercicio 5.2
const multiplicar2 = (a, b) => a * b;
console.log(multiplicar2(2, 3));

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log(saludar());


// 6. SCOPE

// Ejercicio 6.1
let global = "Soy global";

function prueba() {
  let local = "Soy local";
  console.log(global);
  console.log(local);
}

prueba();

console.log(global);
// console.log(local); // no funciona porque es local

// Ejercicio 6.2
let coche = {
  marca: "Toyota",
  mostrarMarca: function () {
    console.log(this.marca);
  }
};

coche.mostrarMarca();
// this hace referencia al objeto coche

// 7. ARRAYS

// Ejercicio 7.1
let frutas = ["Manzana", "Banana"];

frutas.push("Naranja");
console.log(frutas);

frutas.pop();
console.log(frutas);

// Ejercicio 7.2
let numeros = [1, 2, 3];

let doble = numeros.map(n => n * 2);
console.log(doble);

let mayores = numeros.filter(n => n > 1);
console.log(mayores);

// Ejercicio 7.3
frutas.forEach(f => console.log(f));

console.log(frutas.find(f => f === "Banana"));
console.log(frutas.findIndex(f => f === "Manzana"));

// 8. OBJETOS Y CLASES

// Ejercicio 8.1
let libro = {
  titulo: "El principito",
  autor: "Antoine",
  mostrarInfo: function () {
    console.log(this.titulo + " - " + this.autor);
  }
};

libro.mostrarInfo();

// Ejercicio 8.2
class Animal {
  constructor(nombre) {
    this.nombre = nombre;
  }

  saludar() {
    return "Hola soy " + this.nombre;
  }
}

let animal1 = new Animal("Max");
console.log(animal1.saludar());

// Ejercicio 8.3
class Perro extends Animal {
  constructor(nombre, raza) {
    super(nombre);
    this.raza = raza;
  }
}

let perro1 = new Perro("Rocky", "Labrador");
console.log(perro1.saludar());