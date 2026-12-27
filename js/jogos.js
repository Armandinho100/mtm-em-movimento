// EDITE AQUI OS JOGOS. Cada bloco entre { } é um jogo.
//
// tipo "memoria": jogo da memória que já vem no site. Cada par une a foto do sinal ao significado.
//   Salve as fotos em jogos/sinais/ com o mesmo nome escrito em "sinal".
// tipo "link": jogo feito por você. Pode ser um arquivo na pasta jogos/ ("jogos/meu-jogo.html")
//   ou um endereço da internet ("https://..."). Exemplo para copiar, sem as barras //:
//   { tipo:"link", titulo:"Cores em Libras", texto:"Encontre a cor certa.", endereco:"jogos/cores.html" },
const JOGOS = [
  { tipo:"memoria", titulo:"Memória dos números em Libras",
    texto:"Junte a foto do sinal com a quantidade.",
    pares:[
      { sinal:"jogos/sinais/0.jpg", nome:"0", desenho:"" },
      { sinal:"jogos/sinais/1.jpg", nome:"1", desenho:"●" },
      { sinal:"jogos/sinais/2.jpg", nome:"2", desenho:"● ●" },
      { sinal:"jogos/sinais/3.jpg", nome:"3", desenho:"● ● ●" },
      { sinal:"jogos/sinais/4.jpg", nome:"4", desenho:"● ● ● ●" },
      { sinal:"jogos/sinais/5.jpg", nome:"5", desenho:"● ● ● ● ●" },
      { sinal:"jogos/sinais/6.jpg", nome:"6", desenho:"● ● ● ● ● ●" },
      { sinal:"jogos/sinais/7.jpg", nome:"7", desenho:"● ● ● ● ● ● ●" },
      { sinal:"jogos/sinais/8.jpg", nome:"8", desenho:"● ● ● ● ● ● ● ●" },
      { sinal:"jogos/sinais/9.jpg", nome:"9", desenho:"● ● ● ● ● ● ● ● ●" },
      { sinal:"jogos/sinais/10.jpg", nome:"10", desenho:"● ● ● ● ● ● ● ● ● ●" }
    ] }
];