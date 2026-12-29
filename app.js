const $ = s => document.querySelector(s);
const esc = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
const wa = m => "https://wa.me/" + LOJA.whatsapp + "?text=" + encodeURIComponent(m);
const mail = (a, c) => "mailto:" + LOJA.email + "?subject=" + encodeURIComponent(a) + "&body=" + encodeURIComponent(c);
const kz = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " Kz";
const norm = t => t.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

document.querySelectorAll("[data-wa]").forEach(a => a.href = wa("Olá, Marlley iPhone! Gostaria de mais informações."));

function cartao(p) {
  const tem = p.preco !== "" && p.preco != null;
  const msg = `Olá! Estou interessado no produto ${p.nome}${tem ? " (" + kz(p.preco) + ")" : ""}. Está disponível?`;
  return `<article class="card">
    <img src="${esc(p.foto)}" alt="${esc(p.nome)}" loading="lazy" width="400" height="300">
    <h3>${esc(p.nome)}</h3>
    <p>${esc(p.marca)} · ${esc(p.categoria)} · ${esc(p.estado)}</p>${p.descricao.startsWith("EDITAR") ? "" : `<p>${esc(p.descricao)}</p>`}
    <strong class="preco">${tem ? kz(p.preco) : "Consultar preço"}</strong>
    <a class="btn comprar" href="${wa(msg)}" target="_blank" rel="noopener">Comprar</a>
  </article>`;
}

if ($("#destaques")) $("#destaques").innerHTML = PRODUTOS.filter(p => p.destaque).sort((a, b) => b.id - a.id).slice(0, 5).map(cartao).join("");

if ($("#catalogo")) {
  const q = $("#q"), cat = $("#cat"), marca = $("#marca"), ord = $("#ord"), mais = $("#mais");
  let n = 24;
  [...new Set(PRODUTOS.map(p => p.marca))].filter(m => m !== "EDITAR").sort()
    .forEach(m => marca.add(new Option(m, m)));
  cat.value = new URLSearchParams(location.search).get("categoria") || "";
  const mostrar = () => {
    const l = PRODUTOS.filter(p => (!cat.value || p.categoria === cat.value) &&
      (!marca.value || p.marca === marca.value) && norm(p.nome).includes(norm(q.value)));
    if (ord.value) l.sort((a, b) => {
      if (a.preco === "" || b.preco === "") return (a.preco === "") - (b.preco === "");
      return (a.preco - b.preco) * ord.value;
    });
    $("#catalogo").innerHTML = l.slice(0, n).map(cartao).join("") || "<p>Nada encontrado. Mude os filtros ou fale connosco no WhatsApp.</p>";
    $("#total").textContent = l.length + " artigos";
    mais.hidden = l.length <= n;
  };
  [q, cat, marca, ord].forEach(e => e.addEventListener("input", () => { n = 24; mostrar(); }));
  mais.onclick = () => { n += 24; mostrar(); };
  mostrar();
}

if ($("#galeria") && CLIENTES.length) $("#galeria").innerHTML = CLIENTES.map(c =>
  `<figure><img src="${esc(c.foto)}" alt="${esc(c.legenda)}" loading="lazy"><figcaption>${esc(c.legenda)}</figcaption></figure>`).join("");

if ($("#contactos")) {
  const item = (t, h) => `<div><h3>${t}</h3><p>${h}</p></div>`;
  const link = (u, t) => `<a href="${esc(u)}">${esc(t)}</a>`;
  $("#contactos").innerHTML = item("WhatsApp", link("https://wa.me/" + LOJA.whatsapp, "+" + LOJA.whatsapp)) +
    item("Telefone", link("tel:" + LOJA.telefone2, LOJA.telefone2)) + (LOJA.email ? item("Email", link("mailto:" + LOJA.email, LOJA.email)) : "") + item("Localização", esc(LOJA.morada)) +
    item("Horário", esc(LOJA.horario)) + item("Redes sociais", link(LOJA.instagram, "Instagram") +
    (LOJA.facebook ? " " + link(LOJA.facebook, "Facebook") : ""));
}

const topo = $("header"), menu = $(".menu");
menu.onclick = () => menu.setAttribute("aria-expanded", topo.classList.toggle("aberto"));
topo.querySelectorAll("nav a").forEach(a => a.addEventListener("click", () => { topo.classList.remove("aberto"); menu.setAttribute("aria-expanded", false); }));
// Fundo por época (datas de Angola; altere aqui)
const hoje = new Date(new Date().toLocaleString("en-US", { timeZone: "Africa/Luanda" }));
const md = (hoje.getMonth() + 1) * 100 + hoje.getDate();
document.body.classList.add(md >= 1201 || md <= 106 ? "festas" : md >= 515 && md <= 815 ? "cacimbo" : "chuvas");

// QR Code da página Avalie-nos (usa o endereço onde o site estiver publicado)
if (window.QRCode && $(".qr")) {
  const provisorio = window.PREVIA || !location.protocol.startsWith("http");
  const alvo = provisorio ? "https://EDITAR.pages.dev/avalie-nos.html" : new URL("avalie-nos.html", location.href).href;
  document.querySelectorAll(".qr").forEach(e => new QRCode(e, { text: alvo, width: 440, height: 440, correctLevel: QRCode.CorrectLevel.M }));
  document.querySelectorAll(".qrnota").forEach(e => e.textContent = provisorio ? "QR provisório: não imprima. O definitivo aparece no site publicado." : "");
  document.querySelectorAll(".baixar").forEach(b => { b.disabled = provisorio; if (provisorio) b.textContent = "Baixar QR (no site publicado)"; b.onclick = () => {
    const c = document.createElement("canvas"); c.width = 1000; c.height = 1300;
    const x = c.getContext("2d"); x.fillStyle = "#fff"; x.fillRect(0, 0, 1000, 1300);
    x.textAlign = "center"; x.fillStyle = "#0447a8"; x.font = "bold 90px sans-serif"; x.fillText("Avalie-nos", 500, 170);
    x.imageSmoothingEnabled = false; x.drawImage(b.closest(".qrbox").querySelector("canvas"), 120, 260, 760, 760);
    x.fillStyle = "#c94a06"; x.font = "bold 60px sans-serif"; x.fillText("Marlley iPhone", 500, 1150);
    const a = document.createElement("a"); a.download = "qr-avalie-nos.png"; a.href = c.toDataURL(); a.click();
  }; });
}

if ($("#enviar")) $("#enviar").onclick = () => {
  const f = $("#avaliacao"); if (!f.reportValidity()) return;
  const val = id => $(id).value.trim() || "-";
  const txt = ["*Avaliação Marlley iPhone*", "Nome: " + val("#a_nome"), "Telefone: " + val("#a_tel"), "E-mail: " + val("#a_mail"),
    "De onde: " + val("#a_onde"), "Estrelas: " + f.elements.est.value + " de 5", "Atendimento: " + val("#a_atend"),
    "Pensa em voltar: " + val("#a_volta"), "Mensagem para a equipa: " + val("#a_msg")].join("\n");
  const a = document.createElement("a"); a.href = wa(txt); a.target = "_blank"; a.rel = "noopener"; a.click();
};

// Filtros em botões
if ($("#cat")) {
  const cat = $("#cat"), chips = document.createElement("div"); chips.className = "chips";
  chips.innerHTML = [...cat.options].map(o => `<button type="button" data-v="${esc(o.value)}">${esc(o.value || "Tudo")}</button>`).join("");
  $(".filtros").before(chips);
  const marcar = () => chips.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.v === cat.value));
  chips.onclick = e => { const b = e.target.closest("button"); if (!b) return; cat.value = b.dataset.v; cat.dispatchEvent(new Event("input")); };
  cat.addEventListener("input", marcar); marcar();
}

// Vista rápida ao tocar na foto do produto
const vista = document.body.appendChild(document.createElement("dialog"));
document.addEventListener("click", e => {
  const img = e.target.closest(".card img");
  if (img) { vista.innerHTML = img.closest(".card").innerHTML + '<button type="button" class="btn fechar">Fechar</button>'; vista.showModal(); }
  else if (e.target === vista || e.target.closest(".fechar")) vista.close();
});

// Secções surgem ao deslizar
const surgir = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("visto"); surgir.unobserve(e.target); } }));
document.querySelectorAll("main section:not(:first-child)").forEach(sec => { sec.classList.add("surge"); surgir.observe(sec); });

const v = $("video[data-src]");
if (v) {
  v.muted = true;
  const som = $(".som");
  const alternar = () => { v.muted = !v.muted; som.textContent = v.muted ? "🔇 Toque para ouvir" : "🔊 Toque para silenciar"; v.play().catch(() => {}); };
  v.onclick = som.onclick = alternar;
}
if (v) new IntersectionObserver(([e]) => {
  if (!e.isIntersecting) return v.pause();
  if (!v.src) v.src = v.dataset.src;
  v.play().catch(() => v.controls = true);
}).observe(v);
