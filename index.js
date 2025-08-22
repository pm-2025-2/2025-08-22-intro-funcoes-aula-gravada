// Thinking Fast and Slow - Daniel Kahneman
// https://www.youtube.com/watch?v=PirFrDVRBo4
// Totalmente gerado por IA
function mmc(a, b) {
    var maior = a > b ? a : b
    var mmc = maior
    while (mmc % a != 0 || mmc % b != 0) {
        mmc += maior
    }
    return mmc
}

console.log(mmc(3, 5)) // 15
console.log(mmc(4, 6)) // 12

// declaração de função
// especificação da função pluralizar
// entrar palavra no singular e sair no plural
     // nomefunção(parâmetro1, parâmetro2, parâmetron)
function pluralizar(palavra) { // escopo
    if (palavra == undefined) return null

    console.log(palavra)
    var plural
    if (palavra[palavra.length - 1] == 'r') {
        plural = palavra + 'es'
    } else {
        plural = palavra  + 's'
    }
    // console.log(plural)
    return plural
}

console.log(pluralizar())

// executar a função, chamar a função (function call)
pluralizar('cachorro') // argumento

console.log('[' + pluralizar('cachorro') + ']')

var teste = pluralizar('teste')
console.log(teste)

var p1 = 'gato' // "cor"

var plural
if (p1[p1.length - 1] == 'r') {
    plural = p1 + 'es'
} else {
    plural = p1  + 's'
}
console.log(plural)

var p2 = 'cor'
var plural
if (p2[p2.length - 1] == 'r') {
    plural = p2 + 'es'
} else {
    plural = p2  + 's'
}
console.log(plural)

var p3 = 'microfone'
var plural = pluralizar(p3)
console.log(plural)
//          ARGS[0], ARGS[1]
function meulog(conteudo, simbolo = '*') {
    if (conteudo != undefined) {
        // hack, workaround, gambiarra
        conteudo = '' + conteudo
        var barra = ''
    
        for (var i = 0; i < conteudo.length + 2; i++) barra += simbolo

        console.log(barra)
        console.log(simbolo + conteudo + simbolo)
        console.log(barra)
    }
    // return // não tem saída
}

meulog('tads','%')
// console.log(r)
meulog(123)

var sem = meulog('teste') // meulog não tem retorno
console.log(sem)

// nome: rolarDado
// entrada: não há
// saída: um número de 1 a 6
function rolarDado() {
    return Number.parseInt((Math.random() * 6) + 1)
}

console.log(rolarDado())

console.log(rolarDado())
console.log(rolarDado())
console.log(rolarDado())
console.log(rolarDado())
console.log(rolarDado())
console.log(rolarDado())
console.log(rolarDado())