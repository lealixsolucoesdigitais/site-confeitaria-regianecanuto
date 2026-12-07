// ===== Animações =====
// Tudo aqui só roda com a classe "anima" no <html> (quem pediu "reduzir movimento" vê o site parado).
(() => {
  const raiz = document.documentElement;
  if (!raiz.classList.contains("anima")) return;

  const telaFina = matchMedia("(pointer: fine)").matches;

  // ---------- 1. Abertura: o selo RC carimba e a cortina vinho sobe (uma vez por visita) ----------
  const jaViu = sessionStorage.getItem("rc-abertura");
  const comecaHero = () => raiz.classList.add("pronto");
  if (jaViu) {
    requestAnimationFrame(comecaHero);
  } else {
    sessionStorage.setItem("rc-abertura", "1");
    const abertura = document.createElement("div");
    abertura.className = "abertura";
    abertura.setAttribute("aria-hidden", "true");
    abertura.innerHTML =
      '<div class="abertura__miolo"><svg class="abertura__selo"><use href="#selo-rc"/></svg>' +
      '<span class="abertura__nome">Regiane Canuto</span><span class="abertura__sub">confeitaria</span></div>';
    document.body.appendChild(abertura);
    raiz.classList.add("abrindo");
    setTimeout(() => {
      abertura.classList.add("sai");
      raiz.classList.remove("abrindo");
      setTimeout(comecaHero, 250);
      setTimeout(() => abertura.remove(), 1100);
    }, 1350);
  }

  // ---------- 2. Título do topo: cada palavra sobe de dentro de uma máscara ----------
  const h1 = document.querySelector(".hero h1");
  if (h1) {
    const partes = [];
    h1.childNodes.forEach((no) => {
      if (no.nodeType === 3) no.textContent.split(/(\s+)/).forEach((t) => t && partes.push(t));
      else partes.push(no.outerHTML);
    });
    let i = 0;
    h1.innerHTML = partes
      .map((t) => (/^\s+$/.test(t) ? " " : `<span class="palavra"><span style="--i:${i++}">${t}</span></span>`))
      .join("");
  }

  // ---------- 3. Revelar ao rolar, em sequência dentro de cada grade ----------
  document.querySelectorAll(".produtos, .lojas, .passos, .depoimentos, .numeros, .rodape__grid").forEach((grade) => {
    [...grade.children].forEach((filho, n) => filho.style.setProperty("--atraso", `${(grade.classList.contains("rodape__grid") ? n : n % 3) * 0.12}s`));
  });
  document.querySelectorAll(".secao__cabeca, .historia__texto").forEach((bloco) => bloco.classList.add("revelar-filhos"));

  // a foto da história começa toda recortada, e o navegador não a "vê" na tela: observa a seção inteira
  const retrato = document.querySelector(".foto--retrato");
  if (retrato) {
    const obsRetrato = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { retrato.classList.add("visivel"); obsRetrato.disconnect(); }
    }), { threshold: 0.25 });
    obsRetrato.observe(retrato.parentElement);
  }

  // ---------- 4. Números contando ----------
  const conta = (el) => {
    const alvo = +el.dataset.conta, sufixo = el.dataset.sufixo || "", t0 = performance.now(), dur = 2200;
    const passo = (t) => {
      const p = Math.min((t - t0) / dur, 1), suave = 1 - Math.pow(1 - p, 4);
      el.textContent = Math.round(alvo * suave) + sufixo;
      if (p < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  };
  const obsNumeros = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { conta(e.target); obsNumeros.unobserve(e.target); }
  }), { threshold: 0.6 });
  document.querySelectorAll("[data-conta]").forEach((el) => { el.textContent = "0" + (el.dataset.sufixo || ""); obsNumeros.observe(el); });

  // ---------- 5. Parallax suave nas fotos grandes + cabeçalho que some ao descer ----------
  const moveis = [
    { el: document.querySelector(".hero__fotos .foto--grande img"), v: 0.03 },
    { el: document.querySelector(".hero__fotos .foto--pequena"), v: -0.04 },
    { el: document.querySelector(".hero__badge"), v: -0.06 },
    { el: document.querySelector(".foto--retrato img"), v: 0.04, relativo: true },
  ].filter((m) => m.el);
  const topo = document.getElementById("topo");
  let ultimoY = scrollY, pedido = false;

  // faixa de produtos: anda sozinha e acelera com a rolagem
  const trilho = document.querySelector(".faixa__trilho");
  let posFaixa = 0, impulso = 0;
  if (trilho) trilho.classList.add("faixa__trilho--js");

  const quadro = () => {
    pedido = false;
    const y = scrollY, h = innerHeight;
    // usa a propriedade "translate" (separada de transform/scale) para não brigar com as animações de entrada
    moveis.forEach(({ el, v, relativo }) => {
      let d = y;
      if (relativo) { const r = el.parentElement.getBoundingClientRect(); d = -(r.top + r.height / 2 - h / 2); }
      el.style.translate = `0 ${(d * v).toFixed(1)}px`;
    });
    const desce = y > ultimoY;
    topo.classList.toggle("escondido", desce && y > 500 && !document.getElementById("menu").classList.contains("aberto"));
    impulso += Math.min(Math.abs(y - ultimoY), 60) * 0.02;
    ultimoY = y;
  };
  addEventListener("scroll", () => { if (!pedido) { pedido = true; requestAnimationFrame(quadro); } }, { passive: true });
  quadro();

  if (trilho) {
    const metade = () => trilho.scrollWidth / 2;
    const anda = () => {
      impulso *= 0.96;
      posFaixa -= 0.45 + impulso;
      if (-posFaixa >= metade()) posFaixa += metade();
      trilho.style.transform = `translate3d(${posFaixa}px, 0, 0)`;
      requestAnimationFrame(anda);
    };
    requestAnimationFrame(anda);
  }

  // ---------- 6. Cards que inclinam levemente seguindo o mouse ----------
  // depois que o card terminou de entrar, ele passa a aceitar a inclinação
  document.querySelectorAll(".produto, .loja").forEach((card) => {
    card.addEventListener("transitionend", (e) => {
      if (e.target === card && card.classList.contains("visivel")) card.classList.add("entrou");
    });
  });
  if (telaFina) {
    document.querySelectorAll(".produto, .loja").forEach((card) => {
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--rx", `${(-y * 2.5).toFixed(2)}deg`);
        card.style.setProperty("--ry", `${(x * 3).toFixed(2)}deg`);
      });
      card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
    });

    // botões "magnéticos": puxam um pouco na direção do mouse
    document.querySelectorAll(".btn, .whats-flutuante").forEach((b) => {
      b.addEventListener("pointermove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.setProperty("--mx", `${((e.clientX - r.left) / r.width - 0.5) * 4}px`);
        b.style.setProperty("--my", `${((e.clientY - r.top) / r.height - 0.5) * 3}px`);
      });
      b.addEventListener("pointerleave", () => { b.style.setProperty("--mx", "0px"); b.style.setProperty("--my", "0px"); });
    });
  }
})();
