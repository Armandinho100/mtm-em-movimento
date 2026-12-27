const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

/* ---------- abas ---------- */
history.scrollRestoration = "manual";
const paginas = $$(".pagina"), abas = $$(".abas a"), risco = $(".deslizante");
function moverRisco() {
  const a = $(".abas a[aria-current]");
  if (!a) return;
  risco.style.width = a.offsetWidth - 40 + "px";
  risco.style.transform = `translateX(${a.offsetLeft + 20}px)`;
}
function abrirPagina(primeira) {
  const id = location.hash.slice(1);
  if (id === "conteudo") return;
  const alvo = paginas.find(p => p.id === "p-" + id) || paginas[0];
  paginas.forEach(p => p.hidden = p !== alvo);
  $$(".abas a, .menu a").forEach(a => a.getAttribute("href") === "#" + alvo.id.slice(2)
    ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = (alvo.id === "p-inicio" ? "" : alvo.dataset.titulo + " | ") + "Matemática em Movimento";
  fecharMenu();
  moverRisco();
  if (!primeira) scrollTo({ top: 0, behavior: "instant" });
  aoRolar();
}
addEventListener("hashchange", () => abrirPagina());
addEventListener("resize", () => { moverRisco(); if (innerWidth > 1000) fecharMenu(); });
document.fonts.ready.then(moverRisco);

/* ---------- menu ---------- */
const menu = $("#menu"), botaoMenu = $(".menu-btn");
function alternarMenu(abrir) {
  menu.classList.toggle("aberto", abrir);
  menu.inert = !abrir;
  botaoMenu.setAttribute("aria-expanded", abrir);
  $("main").inert = $(".rodape").inert = abrir;
  document.body.style.overflow = abrir ? "hidden" : "";
}
const fecharMenu = () => alternarMenu(false);
botaoMenu.onclick = () => alternarMenu(!menu.classList.contains("aberto"));
menu.addEventListener("click", e => { if (e.target.closest("a,button")) fecharMenu(); });
addEventListener("keydown", e => { if (e.key === "Escape" && menu.classList.contains("aberto")) { fecharMenu(); botaoMenu.focus(); } });

/* ---------- topo que desliza ---------- */
const topo = $(".topo");
let antes = 0;
function aoRolar() {
  topo.classList.toggle("some", scrollY > antes && scrollY > 200 && !topo.contains(document.activeElement));
  antes = scrollY;
}
addEventListener("scroll", aoRolar, { passive: true });
topo.addEventListener("focusin", () => topo.classList.remove("some"));

/* ---------- materiais para impressão ---------- */
const SIMBOLOS = { portugues: "Aa", matematica: "123", "datas-comemorativas": "★" };
function mostrarArea(area) {
  $$("[data-area]").forEach(b => b.setAttribute("aria-pressed", b.dataset.area === area));
  // arquivos com o mesmo nome (ex.: PDF e Word) ficam no mesmo cartão, PDF primeiro
  const grupos = {};
  IMPRESSOS.filter(a => a.area === area).forEach(a => (grupos[a.titulo] ||= []).push(a));
  const itens = Object.values(grupos);
  const ul = $("#impressos-lista");
  ul.replaceChildren(...itens.map(arquivos => {
    const li = document.createElement("li");
    li.className = "cartao";
    li.innerHTML = `<div class="capa-mat" aria-hidden="true"><b></b></div><div class="info"><h2></h2><p></p><div class="baixar"></div></div>`;
    $("b", li).textContent = SIMBOLOS[area];
    $("h2", li).textContent = arquivos[0].titulo;
    $("p", li).textContent = (arquivos.find(a => a.descricao) || {}).descricao || "";
    arquivos.sort((x, y) => (y.tipo === "PDF") - (x.tipo === "PDF")).forEach((a, i) => {
      const nome = /^docx?$/i.test(a.tipo) ? "Word" : a.tipo;
      const link = document.createElement("a");
      link.className = i ? "btn" : "btn btn-cheio";
      link.href = `materiais/${a.area}/${encodeURIComponent(a.arquivo)}`;
      link.download = a.arquivo;
      link.textContent = `Baixar ${nome} (${a.mb ? String(a.mb).replace(".", ",") : "0,1"} MB)`;
      link.setAttribute("aria-label", `Baixar ${a.titulo} em ${nome}`);
      $(".baixar", li).append(link);
    });
    return li;
  }));
  if (!itens.length) ul.innerHTML = `<li class="nada">Em breve: novos materiais nesta área.</li>`;
}
$$("[data-area]").forEach(b => b.onclick = () => mostrarArea(b.dataset.area));
$$("[data-abrir]").forEach(a => a.addEventListener("click", () => mostrarArea(a.dataset.abrir)));
mostrarArea("portugues");

/* ---------- contato ---------- */
const janela = $("#contato"), msg = $("#msg"), aviso = $(".aviso");
function abrirContato(texto) {
  msg.value = texto; aviso.textContent = ""; janela.showModal();
}
$$("[data-contato]").forEach(b => b.addEventListener("click", () => abrirContato("Olá, professora Ana Claudia!")));
$("#fechar").onclick = () => janela.close();
$("#enviar").onclick = async () => {
  const copia = navigator.clipboard?.writeText(msg.value);
  open(`https://ig.me/m/${CONFIG.instagram}`, "_blank", "noopener");
  try { if (!copia) throw 0; await copia; aviso.textContent = "Mensagem copiada. Cole na conversa do Instagram."; }
  catch { msg.select(); aviso.textContent = "Não deu para copiar sozinho. Copie o texto selecionado."; }
};

$("#ano").textContent = new Date().getFullYear();
abrirPagina(true);

/* ---------- jogos ---------- */
const areaJogos = $("#jogos-lista");
function memoria(jogo, caixa) {
  const cartas = jogo.pares.flatMap((p, i) => [
    { i, html: `<img src="${p.sinal}" alt="Sinal de ${p.nome} em Libras">`, nome: "Sinal de " + p.nome },
    { i, html: p.carta ? `<img src="${p.carta}" alt="Número ${p.nome}">` : `<strong>${p.nome}</strong><span aria-hidden="true">${p.desenho || ""}</span>`, nome: "Número " + p.nome }
  ]).sort(() => Math.random() - .5);
  caixa.innerHTML = `<p class="aviso-jogo" role="status">Toque em duas cartas. Sem pressa.</p>
    <div class="cartas">${cartas.map((c, n) => `<button class="carta" data-n="${n}" aria-label="Carta ${n + 1}, fechada">?</button>`).join("")}</div>
    <button class="btn btn-cheio reiniciar">Jogar de novo</button>`;
  const aviso = $(".aviso-jogo", caixa);
  let abertas = [], feitos = 0;
  $(".reiniciar", caixa).onclick = () => memoria(jogo, caixa);
  $$(".carta", caixa).forEach(b => b.onclick = () => {
    const c = cartas[b.dataset.n];
    if (abertas.length === 2 || b.classList.contains("virada")) return;
    b.classList.add("virada"); b.innerHTML = c.html; b.setAttribute("aria-label", c.nome);
    const img = $("img", b);
    if (img) img.onerror = () => { b.innerHTML = `<small>${c.nome}<br>(falta a foto)</small>`; };
    abertas.push({ b, c });
    if (abertas.length < 2) return;
    const [x, y] = abertas;
    if (x.c.i === y.c.i) {
      [x.b, y.b].forEach(e => e.classList.add("certa"));
      abertas = [];
      aviso.textContent = ++feitos === jogo.pares.length ? "★ Parabéns! Você achou todos os pares." : "✓ Muito bem! É um par.";
    } else {
      aviso.textContent = "✗ Ainda não é o par. Olhe bem as duas cartas.";
      setTimeout(() => {
        [x.b, y.b].forEach((e, k) => { e.classList.remove("virada"); e.textContent = "?"; e.setAttribute("aria-label", `Carta ${+e.dataset.n + 1}, fechada`); });
        abertas = [];
      }, 2500);
    }
  });
}
JOGOS.forEach(j => {
  const bloco = document.createElement("article");
  bloco.className = "jogo";
  bloco.innerHTML = `<h2>${j.titulo}</h2><p>${j.texto}</p><div></div>`;
  const caixa = bloco.lastElementChild;
  if (j.tipo === "memoria") {
    // o jogo só aparece quando todas as fotos dos sinais existem
    caixa.innerHTML = `<p>Carregando…</p>`;
    Promise.all(j.pares.map(p => new Promise((ok, falha) => {
      const img = new Image();
      img.onload = ok; img.onerror = falha; img.src = p.sinal;
    }))).then(() => memoria(j, caixa),
      () => caixa.innerHTML = `<p class="aviso-jogo">Em breve: estamos preparando as fotos dos sinais.</p>`);
  }
  else caixa.innerHTML = `<a class="btn btn-cheio" href="${j.endereco}" target="_blank" rel="noopener">Jogar</a>`;
  areaJogos.append(bloco);
});
const botaoLetras = $("#letras");
function letras(grande) {
  document.documentElement.classList.toggle("letras-grandes", grande);
  botaoLetras.setAttribute("aria-pressed", grande);
  moverRisco();
}
botaoLetras.onclick = () => {
  const grande = !document.documentElement.classList.contains("letras-grandes");
  letras(grande);
  try { localStorage.setItem("letras", grande ? "1" : ""); } catch {}
};
try { if (localStorage.getItem("letras")) letras(true); } catch {}

/* ---------- VLibras: só carrega quando a pessoa toca no botão ---------- */
const botaoLibras = $("#vlibras");
botaoLibras.onclick = () => {
  botaoLibras.disabled = true;
  botaoLibras.textContent = "Abrindo…";
  const script = document.createElement("script");
  script.src = "https://vlibras.gov.br/app/vlibras-plugin.js";
  script.onerror = () => {
    script.remove();
    botaoLibras.disabled = false;
    botaoLibras.textContent = "Tentar de novo";
  };
  script.onload = () => {
    document.body.insertAdjacentHTML("beforeend", '<div vw class="enabled"><div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div></div>');
    const antes = window.onload;
    new window.VLibras.Widget("https://vlibras.gov.br/app");
    // algumas versões do VLibras esperam a página carregar, o que já aconteceu
    if (window.onload !== antes) window.onload();
    if (window.VLibrasWidget?.open) window.VLibrasWidget.open();
    else setTimeout(() => $("[vw-access-button]").click(), 500);
    botaoLibras.remove();
  };
  document.body.append(script);
};
