/*Ejercicios
1. some()
Verifica si algún elemento del arreglo cumple cierta condición.
// 1.1 Verifica si hay algún número mayor que 15
// 1.2 Verifica si algún número es par
*/
const numeros = [3, 7, 10, 18, 21];

// 1.1
const mayorQue15 = numeros.some(num => num > 15);
console.log(mayorQue15); // true

// 1.2
const par = numeros.some(num => num % 2 === 0);
console.log(par); // true

/*2. every()
Comprueba si todos los elementos cumplen una condición.
// Ejercicios:
// 2.1 Verifica si todos son mayores o iguales a 18
// 2.2 Verifica si todos son números pares
*/
const edades = [22, 34, 19, 45, 28];

// 2.1
const todosMayoresIguales18 = edades.every(edad => edad >= 18);
console.log(todosMayoresIguales18); // true

// 2.2
const todosSonPares = edades.every(edad => edad % 2 === 0);
console.log(todosSonPares); // false

/*3. fill()
Rellena partes de un arreglo con un valor específico.
// Ejercicios:
// 3.1. Rellena las tres primeras posiciones con 'x'
// 3.2. Rellena desde la posición 2 hasta la 4 con 'z'
*/
let letras = ['a', 'b', 'c', 'd', 'e'];
// 3.1
letras.fill('x', 0, 3);
console.log(letras); 
// 3.2
letras.fill('z', 2, 5);
console.log(letras);

/* 4. filter()
Crea un nuevo arreglo con los elementos que cumplen una condición.
// Ejercicios:
// 4.1 Filtra los productos que cuesten más de 100
// 4.2 Filtra los productos cuyo nombre tenga más de 5 letras
*/
const productos = [
  { nombre: 'Laptop', precio: 1200 },
  { nombre: 'Mouse', precio: 25 },
  { nombre: 'Teclado', precio: 75 },
  { nombre: 'Monitor', precio: 300 }
];
// 4.1
const productosCaros = productos.filter(producto => producto.precio > 100);
console.log(productosCaros);
// 4.2
const productosLargos = productos.filter(producto => producto.nombre.length > 5);
console.log(productosLargos);

/*5. find()
Devuelve el primer elemento que cumpla la condición.

const alumnos = [
  { nombre: 'Ana', edad: 17 },
  { nombre: 'Luis', edad: 20 },
  { nombre: 'Carmen', edad: 19 }
];

// Ejercicios:
// 5.1 Encuentra al primer alumno mayor de 18 años
// 5.2 Encuentra al alumno cuyo nombre sea 'Luis'
*/

const alumnos = [
  { nombre: 'Ana', edad: 17 },
  { nombre: 'Luis', edad: 20 },
  { nombre: 'Carmen', edad: 19 }
];
// 5.1
const primerMayor18 = alumnos.find(alumno => alumno.edad > 18);
console.log(primerMayor18); 
// 5.2
const alumnoLuis = alumnos.find(alumno => alumno.nombre === 'Luis');
console.log(alumnoLuis); 

/*6. findIndex()
Devuelve el índice del primer elemento que cumpla la condición.

const frutas = ['manzana', 'plátano', 'pera', 'fresa', 'uva'];

// Ejercicios:
// 6.1 Encuentra el índice de 'pera'
// 6.2 Encuentra el índice de la primera fruta con más de 5 letras*/

const frutas = ['manzana', 'plátano', 'pera', 'fresa', 'uva'];
// 6.1
const indicePera = frutas.findIndex(fruta => fruta === 'pera');
console.log(indicePera);

// 6.2
const indiceFrutaLarga = frutas.findIndex(fruta => fruta.length > 5);
console.log(indiceFrutaLarga);

/*7. Set
Estructura de datos que no permite valores duplicados.

const numerosDuplicados = [1, 2, 2, 3, 4, 4, 5];

// Ejercicios:
// 7.1 Crea un Set para eliminar los duplicados
// 7.2 Convierte el Set nuevamente a un arreglo sin duplicados
// 7.3 Agrega un nuevo número al Set y verifica si ya existe
*/
const numerosDuplicados = [1, 2, 2, 3, 4, 4, 5];
// 7.1
const conjuntoNumeros = new Set(numerosDuplicados);
console.log(conjuntoNumeros);
// 7.2
const arregloSinDuplicados = Array.from(conjuntoNumeros);
console.log(arregloSinDuplicados);

// 7.3
conjuntoNumeros.add(6);
console.log(conjuntoNumeros.has(6)); // true
conjuntoNumeros.add(3);
console.log(conjuntoNumeros.has(3)); // true

/*8. Practica
Crea un arreglo de objetos llamado personas con propiedades nombre, edad, y ciudad.

Luego realiza los siguientes pasos:

Filtra las personas mayores de 18 años.
Usa some() para saber si hay alguien de "Madrid".
Usa every() para verificar si todos son mayores de edad.
Usa find() para obtener la primera persona de "México".
Usa findIndex() para obtener la posición de alguien llamado "Ana".
*/
const personas = [
  { nombre: 'Ana', edad: 22, ciudad: 'Madrid' },
  { nombre: 'Luis', edad: 17, ciudad: 'Barcelona' },
  { nombre: 'Carmen', edad: 19, ciudad: 'México' },
  { nombre: 'Pedro', edad: 25, ciudad: 'Sevilla' }
];
// Filtra las personas mayores de 18 años.
const mayoresDe18 = personas.filter(persona => persona.edad > 18);
console.log(mayoresDe18);
// Usa some() para saber si hay alguien de "Madrid".
const hayDeMadrid = personas.some(persona => persona.ciudad === 'Madrid');
console.log(hayDeMadrid);
// Usa every() para verificar si todos son mayores de edad.
const todosMayores = personas.every(persona => persona.edad >= 18);
console.log(todosMayores);  
// Usa find() para obtener la primera persona de "México".  
const primeraDeMexico = personas.find(persona => persona.ciudad === 'México');
console.log(primeraDeMexico);
// Usa findIndex() para obtener la posición de alguien llamado "Ana".
const indiceAna = personas.findIndex(persona => persona.nombre === 'Ana');
console.log(indiceAna);
