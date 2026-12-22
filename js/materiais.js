// EDITE AQUI: contato e materiais.
const CONFIG = {
  whatsapp: "", // ex.: "5598999999999". Vazio = o contato vai pelo Instagram.
  instagram: "matematica_movimento"
};

// publico: "professores", "familias", "estudantes"
// preco: "Grátis", "R$ 15,00" ou "Valor sob consulta"
// amostra: caminho de um arquivo (PDF ou página). Deixe "" se não houver.
const MATERIAIS = [
  { id:"somas", titulo:"Somas com cores", simbolo:"2+3", preco:"Grátis",
    texto:"Contar e somar usando cores como apoio visual.",
    publico:["professores","familias","estudantes"], amostra:"amostras/somas-com-cores.html" },
  { id:"patinho", titulo:"O Patinho Feio", simbolo:"Aa", preco:"Valor sob consulta",
    texto:"Atividade a partir da história, com leitura visual.",
    publico:["professores","familias"], amostra:"" }
];
