// Rode com:  node colocar-arquivos.js
// Acha os dois arquivos em Word, copia para as pastas certas e atualiza o site.
const fs = require("fs"), path = require("path"), os = require("os");
const onde = [__dirname, path.join(__dirname, ".."), path.join(os.homedir(), "Downloads")];
const arquivos = [
  ["portuguesopatinhofeio_compressed.docx", "portugues", "O Patinho Feio.docx"],
  ["jogonúmeros_compressed.docx", "matematica", "Jogo dos Números.docx"]
];
for (const [origem, area, destino] of arquivos) {
  const achado = onde.map(p => path.join(p, origem)).find(p => fs.existsSync(p));
  if (!achado) { console.log("NÃO ENCONTREI: " + origem + " (coloque em Downloads e rode de novo)"); continue; }
  fs.mkdirSync(path.join(__dirname, "materiais", area), { recursive: true });
  fs.copyFileSync(achado, path.join(__dirname, "materiais", area, destino));
  console.log("OK: " + destino);
}
require("./atualizar-materiais.js");
