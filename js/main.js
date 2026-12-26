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

/* ---------- materiais ---------- */
let salvos = [];
try { salvos = JSON.parse(localStorage.getItem("salvos")) || []; } catch {}
let filtro = "todos";
const lista = $("#lista"), campo = $("#busca");
const limpar = t => t.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
const forma = "M24 41S5 30 5 17C5 11 9.500 7 15 7c4 0 7.500 2.200 9 5.500C25.500 9.200 29 7 33 7c5.500 0 10 4 10 10 0 13-19 24-19 24Z";
const coracao = m => `<button class="coracao" data-salvar="${m.id}" aria-pressed="${salvos.includes(m.id)}" aria-label="Salvar ${m.titulo}">
  <svg viewBox="0 0 48 48" aria-hidden="true"><clipPath id="c-${m.id}"><path d="${forma}"/></clipPath>
  <g clip-path="url(#c-${m.id})"><g class="liq"><path class="onda" fill="#CB0023" d="M0 9q3-4 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0V48H0Z"/></g></g>
  <path d="${forma}" fill="none" stroke="#CB0023" stroke-width="3"/></svg></button>`;

lista.innerHTML = MATERIAIS.map(m => `<li class="item" data-id="${m.id}">
  <div class="folha" aria-hidden="true">${m.simbolo}</div>
  <div><h2>${m.titulo}</h2><p>${m.texto}</p><p class="preco">${m.preco}</p></div>
  <div class="item-acoes">
    ${m.amostra
      ? `<a class="btn btn-cheio" href="${m.amostra}" target="_blank" rel="noopener">Abrir folha de exemplo</a>`
      : `<button class="btn btn-cheio" data-pegar="${m.id}">Quero este material</button>`}
    ${coracao(m)}
  </div></li>`).join("");

function filtrar() {
  const termo = limpar(campo.value.trim());
  let n = 0;
  MATERIAIS.forEach(m => {
    const ok = (filtro === "todos" || (filtro === "salvos" ? salvos.includes(m.id) : m.publico.includes(filtro)))
      && limpar(m.titulo + " " + m.texto).includes(termo);
    $(`.item[data-id="${m.id}"]`).hidden = !ok;
    n += ok;
  });
  $("#qtd").textContent = salvos.length;
  const vazio = $("#vazio");
  vazio.hidden = n > 0;
  vazio.textContent = filtro === "salvos" && !termo
    ? "Toque no coração de um material para guardá-lo aqui."
    : "Nenhum material encontrado. Tente outra palavra ou escolha “Todos”.";
}
function escolher(f) {
  filtro = f;
  $$("[data-filtro]").forEach(b => b.setAttribute("aria-pressed", b.dataset.filtro === f));
  filtrar();
}
$$("[data-filtro]").forEach(b => b.onclick = () => escolher(b.dataset.filtro));
$$("[data-publico]").forEach(a => a.addEventListener("click", () => { campo.value = ""; escolher(a.dataset.publico); }));
campo.addEventListener("input", filtrar);

const busca = $(".busca"), lupa = $(".lupa");
function alternarBusca(abrir) {
  busca.classList.toggle("aberta", abrir);
  lupa.setAttribute("aria-expanded", abrir);
  lupa.setAttribute("aria-label", abrir ? "Fechar busca" : "Abrir busca");
  campo.tabIndex = abrir ? 0 : -1;
  if (abrir) campo.focus(); else { campo.value = ""; filtrar(); }
}
lupa.onclick = () => alternarBusca(!busca.classList.contains("aberta"));
campo.onkeydown = e => { if (e.key === "Escape") { alternarBusca(false); lupa.focus(); } };

lista.addEventListener("click", e => {
  const s = e.target.closest("[data-salvar]"), p = e.target.closest("[data-pegar]");
  if (s) {
    const id = s.dataset.salvar;
    salvos = salvos.includes(id) ? salvos.filter(x => x !== id) : [...salvos, id];
    s.setAttribute("aria-pressed", salvos.includes(id));
    try { localStorage.setItem("salvos", JSON.stringify(salvos)); } catch {}
    filtrar();
  }
  if (p) {
    const m = MATERIAIS.find(x => x.id === p.dataset.pegar);
    abrirContato(`Olá, professora! Tenho interesse no material "${m.titulo}".`);
  }
});

/* ---------- materiais para impressão ---------- */
function mostrarArea(area) {
  $$("[data-area]").forEach(b => b.setAttribute("aria-pressed", b.dataset.area === area));
  const itens = IMPRESSOS.filter(a => a.area === area);
  const ul = $("#impressos-lista");
  ul.replaceChildren(...itens.map(a => {
    const li = document.createElement("li");
    li.innerHTML = `<b aria-hidden="true"></b><span><strong></strong><small></small></span><a class="btn btn-cheio" download>Baixar</a>`;
    $("b", li).textContent = a.tipo.slice(0, 4);
    $("strong", li).textContent = a.titulo;
    $("small", li).textContent = `${a.tipo} · ${a.mb ? String(a.mb).replace(".", ",") + " MB" : "menos de 0,1 MB"}`;
    const link = $("a", li);
    link.href = `materiais/${a.area}/${encodeURIComponent(a.arquivo)}`;
    link.setAttribute("aria-label", "Baixar " + a.titulo);
    return li;
  }));
  if (!itens.length) ul.innerHTML = `<li>Em breve: novos materiais nesta área.</li>`;
}
$$("[data-area]").forEach(b => b.onclick = () => mostrarArea(b.dataset.area));
mostrarArea("portugues");

/* ---------- contato ---------- */
const janela = $("#contato"), msg = $("#msg"), aviso = $(".aviso");
if (CONFIG.whatsapp) {
  $("#enviar").textContent = "Enviar pelo WhatsApp";
  $("#contato p").textContent = "Escreva sua mensagem e envie pelo WhatsApp.";
}
function abrirContato(texto) {
  msg.value = texto; aviso.textContent = ""; janela.showModal();
}
$$("[data-contato]").forEach(b => b.addEventListener("click", () => abrirContato("Olá, professora Ana Claudia!")));
$("#fechar").onclick = () => janela.close();
$("#enviar").onclick = async () => {
  if (CONFIG.whatsapp) return void open(`https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(msg.value)}`, "_blank", "noopener");
  const copia = navigator.clipboard?.writeText(msg.value);
  open(`https://ig.me/m/${CONFIG.instagram}`, "_blank", "noopener");
  try { if (!copia) throw 0; await copia; aviso.textContent = "Mensagem copiada. Cole na conversa do Instagram."; }
  catch { msg.select(); aviso.textContent = "Não deu para copiar sozinho. Copie o texto selecionado."; }
};

$("#ano").textContent = new Date().getFullYear();
filtrar();
abrirPagina(true);

/* ---------- jogos ---------- */
const areaJogos = $("#jogos-lista");
function memoria(jogo, caixa) {
  const cartas = jogo.pares.flatMap((p, i) => [
    { i, html: `<img src="${p.sinal}" alt="Sinal de ${p.nome} em Libras">`, nome: "Sinal de " + p.nome },
    { i, html: `<strong>${p.nome}</strong><span aria-hidden="true">${p.desenho || ""}</span>`, nome: "Número " + p.nome }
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
