// Rode com:  node atualizar-materiais.js
// Lê as pastas em materiais/ e recria a lista que aparece no site.
const fs = require("fs"), path = require("path");
const lista = [];
let descricoes = {};
try { descricoes = JSON.parse(fs.readFileSync(path.join(__dirname, "materiais", "descricoes.json"), "utf8")); } catch {}
for (const area of ["portugues", "matematica", "datas-comemorativas"]) {
  const pasta = path.join(__dirname, "materiais", area);
  fs.mkdirSync(pasta, { recursive: true });
  for (const nome of fs.readdirSync(pasta).sort((a, b) => a.localeCompare(b, "pt-BR", { numeric: true }))) {
    const info = fs.statSync(path.join(pasta, nome));
    if (!info.isFile() || nome === "LEIA.txt" || /^(\.|~\$)|^(desktop\.ini|thumbs\.db)$/i.test(nome)) continue;
    const ext = path.extname(nome);
    lista.push({ area, arquivo: nome, descricao: descricoes[nome] || "", titulo: path.basename(nome, ext).replace(/[ _-]compressed$/i, "").replace(/[-_]+/g, " "),
      tipo: ext.slice(1).toUpperCase() || "ARQUIVO", mb: +(info.size / 1048576).toFixed(1) });
  }
}
fs.writeFileSync(path.join(__dirname, "js", "impressos.js"),
  "// Gerado por atualizar-materiais.js. Não edite à mão.\nconst IMPRESSOS = " + JSON.stringify(lista, null, 2) + ";\n");
console.log(lista.length + " arquivo(s) na lista.");
