const numeros = ['1', '2', '3', '4', '1'];
let filtro = numeros.filter(numero => numero > '3'); // Retorna un nuevo array con los elementos que cumplen la condición
console.log(numeros);
console.log(filtro);
// Salida esperada:
// [ '1', '2', '3', '4' ]
// [ '4' ]

let index = numeros.findIndex((numero) => numero === '3'); // Retorna el índice del primer elemento que cumple la condición
console.log(index);
// Salida esperada:
// 2

let encontrado = numeros.find((numero) => numero === '3'); // Retorna el primer elemento que cumple la condición
console.log(encontrado);
// Salida esperada:
// '3'

let mapeado = numeros.map((numero) => numero + ' - mapeado'); // recorre un arreglo y genero otro nuevo a partir del original
console.log(mapeado);
// Salida esperada:
// [ '1 - mapeado', '2 - mapeado', '3 - mapeado', '4 - mapeado' ]

/*let fill = numeros.fill('0'); // Rellena todos los elementos del array con un valor estático
                              // sobreescribe el array original el que ya existe
console.log(fill);
// Salida esperada:
// [ '0', '0', '0', '0' ]
*/
let some = numeros.some((numero) => numero === '2'); // Retorna true si al menos un elemento cumple la condición
                                                     // de lo contrario retorna false y 
console.log(some);
// Salida esperada:
// true

let every = numeros.every((numero) => numero !== '5'); // Retorna true si todos los elementos cumplen la condición
                                                      // de lo contrario retorna false
console.log(every);

let set = new Set(numeros); // Crea un conjunto a partir de un array
console.log(set);
// Salida esperada:
// Set(4) { '1', '2', '3', '4' }


