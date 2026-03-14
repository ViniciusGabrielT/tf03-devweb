// criação e uso de object / uso de array dentro de object
const objeto1 = {
    prop_simples1: "string",
    prop_simples2: 1000,
    prop_simples3: true,
    array: [1,2,3,4,5]
}

const objeto2 = {
    prop_simples1: "string",
    prop_simples2: 1000,
    prop_simples3: true,
    array: [1,2,3,4,5]
}

console.log(typeof objeto1) // object

// iteração nas propriedades do objeto com for...in
for (const key in objeto1) {
    console.log(key) // prop_simples1
                    // prop_simples2
                    // prop_simples3
                    // array
}

// iteração nos itens do array com for...of
for (const item of objeto1["array"]){
    console.log(item) // 1 2 3 4 5
}

// exemplo de cópia por referência
const a = {v: 10}
const b = {v: 10}

const copia_a = a
console.log(copia_a) // { v: 10 }

const copia_b = b
console.log(copia_b) // { v: 10 }

// comparação entre tipos de referência
console.log(copia_a == copia_a) // true
console.log(copia_a == copia_b) // false

console.log(copia_a === copia_a) // true
console.log(copia_a === copia_b) // false

// exemplo de cópia com spread operator
const user = {nome: "Leandro"}
const copy = {...user}
console.log(copy) // { nome: 'Leandro' }

// transformação do objeto em JSON com JSON.stringify()
console.log(JSON.stringify(objeto1)) // {"prop_simples1":"string","prop_simples2":1000,"prop_simples3":true,"array":[1,2,3,4,5]}