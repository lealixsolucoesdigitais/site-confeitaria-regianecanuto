// ===== Configuração =====
// Troque pelo número oficial da confeitaria (só dígitos, com DDI e DDD). Ex.: "5511999999999"
const WHATSAPP_NUMERO = "5511957142784";
const WHATSAPP_MENSAGEM = "Olá! Vim pelo site e gostaria de fazer uma encomenda.";

// Links de WhatsApp
document.querySelectorAll(".js-whats").forEach((el) => {
  if (WHATSAPP_NUMERO) {
    el.href = `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(WHATSAPP_MENSAGEM)}`;
    el.target = "_blank";
    el.rel = "noopener";
  } else {
    // Sem número configurado: leva para a seção de encomendas
    el.href = "#encomendas";
  }
});

// Fotos: se o arquivo ainda não existir, mostra a ilustração provisória
document.querySelectorAll(".foto img").forEach((img) => {
  const marcar = () => img.closest(".foto").classList.add("sem-imagem");
  if (img.complete && img.naturalWidth === 0) marcar();
  img.addEventListener("error", marcar);
});

// Menu mobile
const toggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");
toggle.addEventListener("click", () => {
  const aberto = menu.classList.toggle("aberto");
  toggle.setAttribute("aria-expanded", aberto);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("aberto");
    toggle.setAttribute("aria-expanded", "false");
  })
);

// Sombra no cabeçalho ao rolar
const topo = document.getElementById("topo");
window.addEventListener("scroll", () => topo.classList.toggle("rolou", window.scrollY > 10), { passive: true });

// Filtro do cardápio
document.querySelectorAll(".filtro").forEach((botao) => {
  botao.addEventListener("click", () => {
    document.querySelectorAll(".filtro").forEach((b) => {
      b.classList.remove("ativo");
      b.setAttribute("aria-selected", "false");
    });
    botao.classList.add("ativo");
    botao.setAttribute("aria-selected", "true");
    const f = botao.dataset.filtro;
    document.querySelectorAll(".produto").forEach((p) => {
      p.classList.toggle("oculto", f !== "todos" && p.dataset.cat !== f);
    });
  });
});

// Revelar elementos ao rolar
const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visivel");
        observador.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".revelar").forEach((el) => observador.observe(el));

// Ano no rodapé
document.getElementById("ano").textContent = new Date().getFullYear();
