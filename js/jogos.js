// EDITE AQUI OS JOGOS. Cada bloco entre { } é um jogo.
//
// tipo "memoria": jogo da memória que já vem no site. Cada par une a foto do sinal ao significado.
//   Salve as fotos em jogos/sinais/ com o mesmo nome escrito em "sinal".
// tipo "link": jogo feito por você. Pode ser um arquivo na pasta jogos/ ("jogos/meu-jogo.html")
//   ou um endereço da internet ("https://..."). Exemplo para copiar, sem as barras //:
//   { tipo:"link", titulo:"Cores em Libras", texto:"Encontre a cor certa.", endereco:"jogos/cores.html" },
const JOGOS = [
  { tipo:"memoria", titulo:"Números em Libras: 0 a 5",
    texto:"Junte o sinal com o número.",
    pares:[
      { sinal:"jogos/sinais/0.jpg", carta:"jogos/sinais/numero-0.jpg", nome:"0" },
      { sinal:"jogos/sinais/1.jpg", carta:"jogos/sinais/numero-1.jpg", nome:"1" },
      { sinal:"jogos/sinais/2.jpg", carta:"jogos/sinais/numero-2.jpg", nome:"2" },
      { sinal:"jogos/sinais/3.jpg", carta:"jogos/sinais/numero-3.jpg", nome:"3" },
      { sinal:"jogos/sinais/4.jpg", carta:"jogos/sinais/numero-4.jpg", nome:"4" },
      { sinal:"jogos/sinais/5.jpg", carta:"jogos/sinais/numero-5.jpg", nome:"5" }
    ] },
  { tipo:"memoria", titulo:"Números em Libras: 6 a 10",
    texto:"Junte o sinal com o número.",
    pares:[
      { sinal:"jogos/sinais/6.jpg", carta:"jogos/sinais/numero-6.jpg", nome:"6" },
      { sinal:"jogos/sinais/7.jpg", carta:"jogos/sinais/numero-7.jpg", nome:"7" },
      { sinal:"jogos/sinais/8.jpg", carta:"jogos/sinais/numero-8.jpg", nome:"8" },
      { sinal:"jogos/sinais/9.jpg", carta:"jogos/sinais/numero-9.jpg", nome:"9" },
      { sinal:"jogos/sinais/10.jpg", carta:"jogos/sinais/numero-10.jpg", nome:"10" }
    ] }
];