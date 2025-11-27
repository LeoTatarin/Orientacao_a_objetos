const carroDoJoao = { /*objeto literal */
    modelo: 'Fiesta', /*atributo*/
    fabricante: 'Ford', /*atributo*/
    anoModelo: 2020, /*atributo*/
    anoFabricacao: 2019, /*atributo*/
    acelecar: function() { /*metodo*/
        console.log("vruum");
    }
}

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