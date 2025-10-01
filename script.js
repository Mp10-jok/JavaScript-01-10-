// function exivirBoasVindas (){
//     console.log ('Bem vindo ao curso de javaScript')

// }
// exivirBoasVindas();
// exivirBoasVindas();


// function saudarUsuario (nome){
//     console.log ("Olá," +nome + "!" )

// }
// saudarUsuario("Jonathan")
// saudarUsuario("Paulo")
// saudarUsuario("Pedro")


// function carro (modelo){
//     console.log ("Modelo do seu carro pode ser " + modelo + ".")
// }

// carro('onix');
// carro('Corola');
// carro ('hb20');


// function realizarOperacao (num1 , numb2,callback) {
//     callback (num1,numb2);
// }

// function somar (a,b){
//     console.log("somar", a+b);
// }

// function Multiplicar (a,b){
//     console.log ("Multiplicar", a*b);
// }

// function divisão (a,b){
//     console.log ('divisão', a/b);

// }

// realizarOperacao(9,3,somar);
// realizarOperacao(3,2,divisão);
// realizarOperacao(8,8,Multiplicar);


// const soma = (a,b) => a+ b;
// const subtracao = (a,b) => a - b;
// const multplicacao =  (a,b) => a * b;

// console.log ("soma 1:", soma(4,2));
// console.log ("soma 2:", soma(10,5));
// console.log ("soma 3", soma(3,8));

// console.log ("subtracão 1:", subtracao(4,2));
// console.log ("subtração 2:", subtracao(10,5));
// console.log ("subtração 3", subtracao(3,8));

// console.log ("multiplicação 1:",multplicacao(4,2));
// console.log ("multiplicação 2:",multplicacao(10,5));
// console.log ("multiplicação 3",multplicacao(3,8));
// Criando o array
// const numeros = [1, 2, 3, 4, 5];

// const somaTotal = numeros.reduce((acumulador, valorAtual) => acumulador + valorAtual, 0);

// const produtoTotal = numeros.reduce((acumulador, valorAtual) => acumulador * valorAtual, 1);

// console.log("Soma Total:", somaTotal);         
// console.log("Produto Total:", produtoTotal);  


// Definindo a classe Carro
// class Carro {
//     constructor(marca, modelo, cor, ano) {
//         this.marca = marca;
//         this.modelo = modelo;
//         this.cor = cor;
//         this.ano = ano;
        
//     }

//     detalhes() {
//         console.log(`Carro:  ${this.marca} ${this.modelo} ${this.cor}, Ano: ${this.ano} `);
//     }
// }

// const carro1 = new Carro("Toyota", "Corolla", "Prata", 2020);

// const carro2 = new Carro("Honda", "Civic", "Branco ", 2023);

// const carro3 = new Carro ("Chevrolet", "s10", " Preto " ,2015)

// carro1.detalhes(); 
// carro2.detalhes(); 
// carro3.detalhes();



const slogan = document.getElementById("slogan")
const contador = document.getElementById("contador-tarefas")
const semTarefas = document.getElementById("sem-tarefas")
const botaoAdd = document.getElementById('botao-form')
const listaTarefas = document.getElementById("lista-tarefas")
const inputTarefa = document.getElementById("input-tarefa")
// Modifique o slogan a partir do nome que o usuário digitar

// const nomeUsuario = prompt("Digite o seu nome")
// if (nomeUsuario) {
    //     slogan.textContent += `, ${nomeUsuario}!`
    //     listaTarefas.style.backgroundColor = "blue"
    // } else {
        //     slogan.textContent += `, Visitante!`
        // }

function marcarComoConcluido(e) {
    // A classe aplica corretamente para conclusão, porém não é retirada
    // quando o usuário desmarcar, corrija isto
    e.target.nextElementSibling.className += ' tarefa-concluida'
}

function removerTarefa(e) {
    const tarefaASerRemovida = e.target.parentElement
    listaTarefas.removeChild(tarefaASerRemovida)
    // Temos que atualizar o contador de tarefas
    // E, se todas as tarefas forem removidas, temos que mostrar
    // novamente semTarefas
}

function adicionarTarefa(e) {
    e.preventDefault()
    const novaLinha = document.createElement("li")
    novaLinha.innerHTML = `<input type="checkbox" onchange="marcarComoConcluido(event)" >
    <p class="tarefa-texto">${e.target.previousElementSibling.value}</p>
    <button class="btn-excluir" onclick="removerTarefa(event)">Excluir</button>
    `
    novaLinha.className = "tarefa"
    listaTarefas.appendChild(novaLinha)
    inputTarefa.value = ""
    inputTarefa.focus()
    atualizarContador()
}

botaoAdd.addEventListener('click', adicionarTarefa)

function atualizarContador() {
    const qtdeTarefas = listaTarefas.children.length
    if (qtdeTarefas > 1) {
        semTarefas.style.display = "none"
    }
    contador.innerText = `Total de Tarefas: ${qtdeTarefas - 1}`
}