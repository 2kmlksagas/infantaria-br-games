let fabricanteAtual = "Todos";
let apenasFavoritos = false;
let favoritos = JSON.parse(localStorage.getItem("retrocloud_favs")) || [];

const gridEl = document.getElementById("grid-consoles");
const favCountEl = document.getElementById("fav-count");

function atualizarContadorFavoritos() {
  favCountEl.innerText = favoritos.length;
}

function toggleFavorito(event, id) {
  event.stopPropagation();
  if (favoritos.includes(id)) {
    favoritos = favoritos.filter(item => item !== id);
  } else {
    favoritos.push(id);
  }
  localStorage.setItem("retrocloud_favs", JSON.stringify(favoritos));
  atualizarContadorFavoritos();
  aplicarFiltros();
}

function alternarFiltroFavoritos() {
  apenasFavoritos = !apenasFavoritos;
  document.getElementById("btn-favoritos").classList.toggle("active", apenasFavoritos);
  aplicarFiltros();
}

function filtrarFabricante(fabricante, botaoEl) {
  fabricanteAtual = fabricante;
  document.querySelectorAll(".pill").forEach(btn => btn.classList.remove("active"));
  botaoEl.classList.add("active");
  aplicarFiltros();
}

function aplicarFiltros() {
  const termo = document.getElementById("busca").value.toLowerCase();

  const filtrados = CONSOLES_DATA.filter(consoleItem => {
    const bateBusca =
      consoleItem.nome.toLowerCase().includes(termo) ||
      consoleItem.fabricante.toLowerCase().includes(termo) ||
      consoleItem.extensoes.toLowerCase().includes(termo);

    const bateFabricante =
      fabricanteAtual === "Todos" || consoleItem.fabricante === fabricanteAtual;

    const bateFavorito =
      !apenasFavoritos || favoritos.includes(consoleItem.id);

    return bateBusca && bateFabricante && bateFavorito;
  });

  renderizarCards(filtrados);
}

function renderizarCards(lista) {
  gridEl.innerHTML = "";

  if (lista.length === 0) {
    gridEl.innerHTML = `<p style="color: #8c919e; grid-column: 1 / -1; text-align: center; padding: 40px;">Nenhum console encontrado com esse filtro.</p>`;
    return;
  }

  lista.forEach(item => {
    const isFav = favoritos.includes(item.id);
    const qtdJogos = item.jogos ? item.jogos.length : 0;
    const card = document.createElement("article");
    card.className = "console-card";
    card.onclick = () => abrirBibliotecaConsole(item);

    const fallbackSvg = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%27200%27%20height%3D%27120%27%3E%3Crect%20width%3D%27200%27%20height%3D%27120%27%20rx%3D%278%27%20fill%3D%27%23050507%27%2F%3E%3Ctext%20x%3D%2750%25%27%20y%3D%2750%25%27%20dominant-baseline%3D%27middle%27%20text-anchor%3D%27middle%27%20fill%3D%27%23c81010%27%20font-family%3D%27sans-serif%27%20font-size%3D%2713%27%3E" + encodeURIComponent(item.nome) + "%3C%2Ftext%3E%3C%2Fsvg%3E";

    card.innerHTML = `
      <button class="fav-btn ${isFav ? "is-fav" : ""}" title="Favoritar console" onclick="toggleFavorito(event, '${item.id}')">
        ${isFav ? "★" : "☆"}
      </button>
      <div class="img-container">
        <img src="${item.img}" alt="${item.nome}" loading="lazy" onerror="this.onerror=null; this.src='${fallbackSvg}';">
      </div>
      <h2>${item.nome}</h2>
      <span class="console-meta">${item.fabricante} • ${item.ano} • ${qtdJogos} jogo(s) pronto(s)</span>
      <span class="ext-badge">${item.extensoes}</span>
    `;

    gridEl.appendChild(card);
  });
}
function abrirBibliotecaConsole(consoleItem) {
  document.getElementById("menu-area").classList.add("hidden");
  document.getElementById("games-area").classList.remove("hidden");
  document.getElementById("games-console-titulo").innerText = consoleItem.nome;
  document.getElementById("games-console-ext").innerText = "Formatos: " + consoleItem.extensoes;
  document.getElementById("status-texto").innerText = `Escolha um jogo disponível de ${consoleItem.nome} ou carregue sua própria ROM/ISO.`;

  const listaEl = document.getElementById("lista-jogos");
  listaEl.innerHTML = "";

  // 1. Botão para o jogador carregar o próprio arquivo local
  const uploadRow = document.createElement("div");
  uploadRow.className = "game-row upload-option";
  uploadRow.onclick = () => iniciarEmulador(consoleItem, null, null);
  uploadRow.innerHTML = `
    <div class="game-row-info">
      <h3>📂 Carregar minha própria ROM / ISO do aparelho</h3>
      <span>Selecione um arquivo (${consoleItem.extensoes}) salvo no seu computador ou celular</span>
    </div>
    <span class="play-tag">Selecionar Arquivo</span>
  `;
  listaEl.appendChild(uploadRow);

  // 2. Lista de jogos pré-carregados (capa local ou automática via Libretro)
  if (consoleItem.jogos && consoleItem.jogos.length > 0) {
    consoleItem.jogos.forEach(jogo => {
      const row = document.createElement("div");
      row.className = "game-row";
      row.onclick = () => iniciarEmulador(consoleItem, jogo.arquivo, jogo.titulo);

      const fallbackCapa = "data:image/svg+xml;utf8,%3Csvg%20xmlns%3D%27http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%27%20width%3D%2760%27%20height%3D%2780%27%3E%3Crect%20width%3D%2760%27%20height%3D%2780%27%20rx%3D%276%27%20fill%3D%27%23090b10%27%20stroke%3D%27%23c81010%27%20stroke-opacity%3D%270.4%27%2F%3E%3Ctext%20x%3D%2730%27%20y%3D%2746%27%20text-anchor%3D%27middle%27%20font-size%3D%2722%27%3E%F0%9F%8E%AE%3C%2Ftext%3E%3C%2Fsvg%3E";

      let imgCapa = fallbackCapa;
      let imgCapaSecundaria = null;

      if (jogo.capa) {
        imgCapa = jogo.capa;
      } else if (consoleItem.libretroDir) {
        const pastaRepo = consoleItem.libretroDir.replace(/ /g, "_");
        const nomeLimpo = jogo.titulo.replace(/[&*/:`<>?\\|"]/g, "_");
        const repoUrl = ["https://", "raw.", "githubusercontent.", "com/libretro-thumbnails/"].join("");

        imgCapa = repoUrl + encodeURIComponent(pastaRepo) + "/master/Named_Boxarts/" + encodeURIComponent(nomeLimpo) + ".png";

        if (consoleItem.id === "arcade") {
          const nomeSemCodigo = jogo.titulo.replace(/\s*\(.*?\)/g, "").replace(/[&*/:`<>?\\|"]/g, "_").trim();
          imgCapaSecundaria = repoUrl + "MAME/master/Named_Boxarts/" + encodeURIComponent(nomeSemCodigo) + ".png";
        }
      }

      const imgEl = document.createElement("img");
      imgEl.src = imgCapa;
      imgEl.alt = jogo.titulo;
      imgEl.className = "game-cover";
      imgEl.referrerPolicy = "no-referrer";
      imgEl.onerror = function () {
        if (imgCapaSecundaria && this.src !== imgCapaSecundaria) {
          this.src = imgCapaSecundaria;
          imgCapaSecundaria = null;
        } else {
          this.onerror = null;
          this.src = fallbackCapa;
        }
      };

      const leftDiv = document.createElement("div");
      leftDiv.className = "game-row-left";
      leftDiv.appendChild(imgEl);

      const infoDiv = document.createElement("div");
      infoDiv.className = "game-row-info";
      infoDiv.innerHTML = `
        <h3>${jogo.titulo}</h3>
        <span>${jogo.genero || "Clássico / Homebrew"} • Carregamento direto na nuvem</span>
      `;
      leftDiv.appendChild(infoDiv);

      const playSpan = document.createElement("span");
      playSpan.className = "play-tag";
      playSpan.innerText = "▶ Jogar Agora";

      row.appendChild(leftDiv);
      row.appendChild(playSpan);
      listaEl.appendChild(row);
    });
  }
}

function voltarParaConsoles() {
  document.getElementById("games-area").classList.add("hidden");
  document.getElementById("menu-area").classList.remove("hidden");
  document.getElementById("status-texto").innerText = "Selecione uma plataforma abaixo para ver os jogos disponíveis ou carregar sua ROM/ISO.";
}

function abrirAjudaControles() {
  const painel = document.getElementById("painel-controles");
  painel.classList.toggle("hidden");
}
function iniciarEmulador(consoleItem, urlDoJogo = null, tituloJogo = null) {
  document.getElementById("menu-area").classList.add("hidden");
  document.getElementById("games-area").classList.add("hidden");
  document.getElementById("player-area").classList.remove("hidden");

  document.getElementById("console-atual").innerText = tituloJogo
    ? `${consoleItem.nome} — ${tituloJogo}`
    : consoleItem.nome;
  document.getElementById("extensoes-atual").innerText = "Formatos: " + consoleItem.extensoes;
  document.getElementById("status-texto").innerText = tituloJogo
    ? `Jogando: ${tituloJogo} (${consoleItem.nome})`
    : `Emulador ativo: ${consoleItem.nome}. Carregue seu arquivo abaixo.`;

  const cdnBase = ["https://", "cdn.", "emulatorjs.org", "/stable/data/"].join("");

  window.EJS_player = "#game";
  window.EJS_core = consoleItem.core;
  window.EJS_pathtodata = cdnBase;
  window.EJS_language = "pt-BR";
  window.EJS_startOnLoaded = true;

  window.EJS_defaultOptions = {
    "shader": "disabled",
    "save-state-location": "browser",
    "mupen64plus-rdp-plugin": "rice",
    "mupen64plus-169screensize": "320x240",
    "mupen64plus-43screensize": "320x240",
    "mupen64plus-CountPerOp": "1"
  };

  if (urlDoJogo) {
    window.EJS_gameUrl = encodeURI(urlDoJogo);
    window.EJS_gameName = urlDoJogo.split("/").pop();
  } else {
    delete window.EJS_gameUrl;
    delete window.EJS_gameName;
  }

  if (consoleItem.bios) {
    window.EJS_biosUrl = encodeURI(consoleItem.bios);
  } else {
    delete window.EJS_biosUrl;
  }

  window.EJS_Buttons = {
    playPause: true,
    restart: true,
    mute: true,
    settings: true,
    fullscreen: true,
    saveState: true,
    loadState: true,
    screenRecord: false,
    gamepad: true,
    cheat: false,
    volume: true,
    saveSavFiles: true,
    loadSavFiles: true,
    quickSave: true,
    quickLoad: true,
    screenshot: true,
    cacheManager: false
  };

  window.EJS_defaultControls = {
    0: {
      0: { value: 79, value2: "BUTTON_1" },
      1: { value: 76, value2: "BUTTON_3" },
      2: { value: 86, value2: "BUTTON_9" },
      3: { value: 13, value2: "BUTTON_10" },
      4: { value: 87, value2: "BUTTON_13" },
      5: { value: 83, value2: "BUTTON_14" },
      6: { value: 65, value2: "BUTTON_15" },
      7: { value: 68, value2: "BUTTON_16" },
      8: { value: 80, value2: "BUTTON_2" },
      9: { value: 186, value2: "BUTTON_4" },
      10: { value: 81, value2: "BUTTON_5" },
      11: { value: 69, value2: "BUTTON_6" },
      12: { value: 49, value2: "BUTTON_7" },
      13: { value: 51, value2: "BUTTON_8" },
      14: { value2: "BUTTON_11" },
      15: { value2: "BUTTON_12" },
      16: { value: 68, value2: "LEFT_STICK_X:+1" },
      17: { value: 65, value2: "LEFT_STICK_X:-1" },
      18: { value: 83, value2: "LEFT_STICK_Y:+1" },
      19: { value: 87, value2: "LEFT_STICK_Y:-1" },
      20: { value2: "RIGHT_STICK_X:+1" },
      21: { value2: "RIGHT_STICK_X:-1" },
      22: { value2: "RIGHT_STICK_Y:+1" },
      23: { value2: "RIGHT_STICK_Y:-1" }
    },
    1: {},
    2: {},
    3: {}
  };

  const script = document.createElement("script");
  script.src = cdnBase + "loader.js";
  document.body.appendChild(script);
}

function voltarMenu() {
  window.location.reload();
}

// Controle definitivo de Tela Cheia sem cortes no celular
function alternarTelaCheiaNativa() {
  const wrapper = document.getElementById("game-wrapper");
  if (!document.fullscreenElement && !document.webkitFullscreenElement) {
    if (wrapper.requestFullscreen) {
      wrapper.requestFullscreen();
    } else if (wrapper.webkitRequestFullscreen) {
      wrapper.webkitRequestFullscreen();
    }
  } else {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    } else if (document.webkitExitFullscreen) {
      document.webkitExitFullscreen();
    }
  }
}

function ajustarAlturaRealTelaCheia() {
  const wrapper = document.getElementById("game-wrapper");
  const gameEl = document.getElementById("game");
  if (!wrapper || !gameEl) return;

  const emTelaCheia =
    document.fullscreenElement ||
    document.webkitFullscreenElement ||
    document.querySelector(".ejs_big_parent");

  if (emTelaCheia) {
    const alturaReal = window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight;
    const larguraReal = window.visualViewport
      ? window.visualViewport.width
      : window.innerWidth;

    wrapper.style.setProperty("height", alturaReal + "px", "important");
    wrapper.style.setProperty("width", larguraReal + "px", "important");
    gameEl.style.setProperty("height", alturaReal + "px", "important");
    gameEl.style.setProperty("width", larguraReal + "px", "important");

    window.dispatchEvent(new Event("resize"));
  } else {
    wrapper.style.removeProperty("height");
    wrapper.style.removeProperty("width");
    gameEl.style.removeProperty("height");
    gameEl.style.removeProperty("width");
  }
}

document.addEventListener("fullscreenchange", () => setTimeout(ajustarAlturaRealTelaCheia, 100));
document.addEventListener("webkitfullscreenchange", () => setTimeout(ajustarAlturaRealTelaCheia, 100));
if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", ajustarAlturaRealTelaCheia);
}

// Modal de Sugestão de Jogos
function abrirModalSugestao() {
  document.getElementById("modal-sugestao").classList.remove("hidden");
  document.getElementById("sugestao-feedback").classList.add("hidden");
}

function fecharModalSugestao() {
  document.getElementById("modal-sugestao").classList.add("hidden");
}

async function enviarSugestao(event) {
  event.preventDefault();
  const btn = document.getElementById("btn-enviar-sugestao");
  const feedback = document.getElementById("sugestao-feedback");

  const dados = {
    jogo: document.getElementById("sug-nome").value,
    console: document.getElementById("sug-console").value,
    observacao: document.getElementById("sug-obs").value
  };

  btn.disabled = true;
  btn.innerText = "Enviando...";

  try {
    const endpoint = ["https://", "formspree.io", "/f/xdezlvbr"].join("");
    const resp = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(dados)
    });

    if (resp.ok) {
      feedback.style.color = "#4ade80";
      feedback.innerText = "✅ Sugestão enviada com sucesso! Obrigado.";
      document.getElementById("form-sugestao").reset();
      setTimeout(fecharModalSugestao, 2000);
    } else {
      throw new Error("Erro no envio.");
    }
  } catch (erro) {
    feedback.style.color = "#fbbf24";
    feedback.innerText = "⚠️ Não foi possível enviar agora. Tente novamente em instantes.";
  } finally {
    feedback.classList.remove("hidden");
    btn.disabled = false;
    btn.innerText = "🚀 Enviar Sugestão";
  }
}

// Inicialização
atualizarContadorFavoritos();
renderizarCards(CONSOLES_DATA);
