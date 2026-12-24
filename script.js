// Simulador: mesmas regras de pontos do SentinelaLog
// (falha +1, fora do horário +1, máquina bloqueada +2).
const simulador = document.getElementById("simulador");

if (simulador) {
  const INICIO = 7, FIM = 18; // o horário final é exclusivo
  const veredito = document.getElementById("veredito");
  const nomes = { normal: "Normal", suspeito: "Suspeito", critico: "Crítico" };

  const classificar = () => {
    const hora = Number(simulador.elements.hora.value);
    const motivos = [];
    let pontos = 0;

    if (simulador.elements.resultado.value === "falha") {
      pontos += 1;
      motivos.push("A tentativa de acesso falhou (+1)");
    }
    if (hora < INICIO || hora >= FIM) {
      pontos += 1;
      motivos.push(`${hora}h está fora do horário permitido (+1)`);
    }
    if (simulador.elements.maquina.value === "bloqueada") {
      pontos += 2;
      motivos.push("A máquina de origem está bloqueada (+2)");
    }
    if (!motivos.length) motivos.push("Nenhum critério de risco foi atingido");

    const nivel = pontos === 0 ? "normal" : pontos === 1 ? "suspeito" : "critico";
    document.getElementById("hora-valor").textContent = `${hora}h`;
    simulador.elements.hora.setAttribute("aria-valuetext", `${hora} horas`);
    veredito.dataset.nivel = nivel;
    veredito.querySelector("strong").textContent = nomes[nivel];
    veredito.querySelector("p").textContent = `${pontos} ${pontos === 1 ? "ponto" : "pontos"} de risco`;
    veredito.querySelector("ul").replaceChildren(...motivos.map(texto => {
      const item = document.createElement("li");
      item.textContent = texto;
      return item;
    }));
  };

  simulador.addEventListener("input", classificar);
  simulador.addEventListener("submit", e => e.preventDefault());
  classificar();
}

// Rosa dos ventos: ao clicar em um link para outra página do site,
// acelera o giro e só então troca de tela.
const rosa = document.querySelector(".circulo svg");

if (rosa) {
  const DURACAO = 900, VELOCIDADE_MAXIMA = 180; // ms e multiplicador do giro lento
  const giro = () => rosa.getAnimations().find(a => a.animationName === "girar");
  let saindo = false;

  const rosaVisivel = () => {
    const { top, bottom } = rosa.getBoundingClientRect();
    return bottom > 0 && top < innerHeight;
  };

  document.addEventListener("click", e => {
    const link = e.target.closest('a[href*=".html"]');
    if (!link || link.target === "_blank" || link.hasAttribute("aria-current")) return;
    // Ctrl, Shift etc. continuam abrindo em outra aba ou janela
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    if (saindo) return e.preventDefault();

    const animacao = giro(); // não existe quando o usuário prefere menos movimento
    if (!animacao || !rosaVisivel()) return;

    e.preventDefault();
    saindo = true;
    const inicio = performance.now();
    const acelerar = agora => {
      if (!saindo) return;
      const t = Math.min(1, Math.max(0, (agora - inicio) / DURACAO));
      animacao.playbackRate = 1 + (VELOCIDADE_MAXIMA - 1) * t * t;
      if (t < 1) requestAnimationFrame(acelerar);
    };
    requestAnimationFrame(acelerar);
    setTimeout(() => { location.href = link.href; }, DURACAO);
  });

  // Ao voltar pelo navegador, a rosa retoma o giro lento
  addEventListener("pageshow", () => {
    saindo = false;
    const animacao = giro();
    if (animacao) animacao.playbackRate = 1;
  });
}

// Ano do rodapé
document.getElementById("year").textContent = new Date().getFullYear();