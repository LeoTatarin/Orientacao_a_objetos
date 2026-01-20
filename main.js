const carroDoJoao = { /*objeto literal */
    modelo: 'Fiesta', /*atributo*/
    fabricante: 'Ford', /*atributo*/
    anoModelo: 2020, /*atributo*/
    anoFabricacao: 2019, /*atributo*/
    acelecar: function() { /*metodo*/
        console.log("vruum");
    }
}
console.log(carroDoJoao.anoFabricacao);

const carroDaMaria =  {
    modelo: 'Ka',
    fabricante: 'Ford',
    anoModelo: 2021,
    anoFabricante: 2020,
    acelerar: function() {
        console.log("vruum");
    }
}


/* funcoes construtoras */
function Carro (modelo, fabricante, anoModelo, anoFabricacao) {
    this.modelo = modelo;
    this.fabricante = fabricante;
    this.anoModelo = anoModelo;
    this.anoFabricacao = anoFabricacao;
    this.acelerar = function () {
        console.log("vruum");
    }
}

const carroDoJoao2 = new Carro("Fiesta","Ford",2020,2019);
const carroDaMaria2 = new Carro("ka","Ford",2021,2020);

console.log(carroDoJoao2);
console.log(carroDaMaria2);

const nome = "gian"
const idade = 30
const ehMaiorDeIdade = true
const conhecimentos = ["html", "css", "javascript"]

const pessoa = {
    nome: nome,
    idade: idade,
    ehMaiorDeIdade: ehMaiorDeIdade,
    conhecimentos: conhecimentos,
}


function exibeAtributo(nomeAtributo) {
    console.log(pessoa[nomeAtributo])
}

exibeAtributo('nome');

pessoa.sobrenome = null;

Object.freeze(pessoa); /* nao permite que const objeto seja alterado*/

pessoa.nome = 'joao';

if (pessoa.sobrenome) { /*considera null e undefined como se não existisse */
    console.log("a pessoa tem um sobrenome")
}

if ('sobrenome' in pessoa) { /*identifica null ou undefined */
    console.log('tem sobrenome');
}

console.log(pessoa.nome)
console.log(pessoa['nome'])

console.log(Object.keys(pessoa)); /* retorno atributos do objeto */
console.log(Object.keys(pessoa).length); /* comprimento do vetor objeto */
console.log(Object.values(pessoa)); /* retorna valores de cada atributo */