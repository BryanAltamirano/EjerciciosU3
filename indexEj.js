//una funcion que diga si existen datos duplicados en un array la funcion debe devolver si hay duplicados o no y cuales son los duplicados
const nombres = ['Ana', 'Luis', 'Pedro', 'Ana', 'Maria', 'Luis'];
let duplicados = nombres.filter((nombre, index) => nombres.findIndex(index => index === nombre) !== index);
let duplicadosEncontrados = duplicados.some(() => true);
let mostrarDuplicados = new Set(duplicados);

console.log(duplicadosEncontrados);    
console.log(mostrarDuplicados);   
