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

// Ano do rodapé
document.getElementById("year").textContent = new Date().getFullYear();