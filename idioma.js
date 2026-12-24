// Troca de idioma. O HTML fica em português; este dicionário guarda o inglês.
// Ao mudar um texto no HTML, atualize também a chave correspondente aqui
// (sem correspondência, o texto continua aparecendo em português).
const INGLES = {
  // Menu, rodapé e textos comuns
  "Pular para o conteúdo": "Skip to content",
  "Principal": "Main",
  "EN/PT: mudar para inglês": "EN/PT: switch to Portuguese",
  "Projetos": "Projects",
  "Sobre": "About",
  "Contato": "Contact",
  "Tiago Oliveira. Sempre aprendendo.": "Tiago Oliveira. Always learning.",
  "Redes e contato": "Social links and contact",
  "E-mail": "Email",
  "Código no GitHub": "Code on GitHub",
  "Foto de Tiago Oliveira": "Photo of Tiago Oliveira",

  // Início
  "Tiago Oliveira | Segurança da Informação e Cloud": "Tiago Oliveira | Information Security and Cloud",
  "Tiago Oliveira, estudante de Ciência da Computação em Recife, focado em Segurança da Informação, Cibersegurança e Cloud Computing.": "Tiago Oliveira, Computer Science student in Recife, Brazil, focused on Information Security, Cybersecurity and Cloud Computing.",
  "Sou Tiago e estudo segurança da informação e cloud em Recife.": "I'm Tiago, and I study information security and cloud in Recife, Brazil.",
  "Curso Ciência da Computação e busco um estágio ou uma vaga júnior na área.": "I'm a Computer Science student looking for an internship or a junior role in the field.",
  "Ver projetos": "View projects",
  "Falar comigo": "Get in touch",
  "Um monitor de acessos que você pode testar aqui e um semáforo que fala com quem atravessa.": "An access monitor you can try right here, and a traffic light that talks to people crossing the street.",
  "Controle de acesso e monitoramento de segurança para laboratórios de informática. Cada acesso é classificado como normal, suspeito ou crítico, sempre com o motivo.": "Access control and security monitoring for computer labs. Each access is classified as normal, suspicious or critical, always with the reason.",
  "Python, com análise por IA (Groq)": "Python, with AI analysis (Groq)",
  "Como funciona": "How it works",
  "Semáforo para pedestres com deficiência visual. Avisa o estado do sinal por som, vibração e luz, e ajusta o volume ao barulho da rua.": "A traffic light for visually impaired pedestrians. It signals its state through sound, vibration and light, and adjusts the volume to the street noise.",
  "C++ e Arduino, projeto em grupo": "C++ and Arduino, group project",
  "Logo do Noisy Light: um pedestre atravessando a faixa, com um semáforo no lugar do corpo": "Noisy Light logo: a pedestrian on a crosswalk, with a traffic light for a body",

  // Simulador
  "Simule um acesso de alguém autorizado das 7h às 18h": "Simulate a login by someone authorized from 7:00 to 18:00",
  "Resultado do login": "Login result",
  "Sucesso": "Success",
  "Falha": "Failure",
  "Máquina de origem": "Source machine",
  "Liberada": "Allowed",
  "Bloqueada": "Blocked",
  "Horário:": "Time:",
  "Normal": "Normal",
  "Suspeito": "Suspicious",
  "Crítico": "Critical",
  "ponto de risco": "risk point",
  "pontos de risco": "risk points",
  "A tentativa de acesso falhou (+1)": "The login attempt failed (+1)",
  "está fora do horário permitido (+1)": "is outside the allowed hours (+1)",
  "A máquina de origem está bloqueada (+2)": "The source machine is blocked (+2)",
  "Nenhum critério de risco foi atingido": "No risk criteria were met",

  // Projetos
  "Projetos | Tiago Oliveira": "Projects | Tiago Oliveira",
  "Projetos de Tiago Oliveira: SentinelaLog, monitoramento de segurança em Python, e Noisy Light, semáforo acessível com Arduino.": "Projects by Tiago Oliveira: SentinelaLog, security monitoring in Python, and Noisy Light, an accessible traffic light built with Arduino.",
  "O problema, as decisões e o código de cada um.": "The problem, the decisions and the code behind each one.",
  "Testar o simulador": "Try the simulator",
  "O problema": "The problem",
  "No cenário do projeto, alguém entra de madrugada na conta de um professor e apaga arquivos. A responsável pelo laboratório só descobre dois dias depois, sem saber quem foi nem de qual máquina.": "In the project's scenario, someone logs into a professor's account in the middle of the night and deletes files. The person in charge of the lab only finds out two days later, with no idea who did it or from which machine.",
  "Como o risco é calculado": "How risk is calculated",
  "Acesso com falha": "Failed login",
  "Fora do horário permitido": "Outside allowed hours",
  "Máquina bloqueada": "Blocked machine",
  "+1 ponto": "+1 point",
  "+2 pontos": "+2 points",
  "Zero ponto é normal, um é suspeito, dois ou mais é crítico. O sistema mostra o motivo de cada ponto.": "Zero points is normal, one is suspicious, two or more is critical. The system shows the reason for each point.",
  "Decisões de segurança": "Security decisions",
  "Senhas guardadas com PBKDF2-HMAC-SHA256, salt aleatório e 200 mil iterações.": "Passwords stored with PBKDF2-HMAC-SHA256, a random salt and 200,000 iterations.",
  "O programa só acrescenta registros de acesso, sem opção de editar.": "The program only appends access records, with no option to edit them.",
  "As ações do administrador também vão para o log de auditoria.": "Administrator actions also go to the audit log.",
  "Matrículas aparecem mascaradas, e cada revelação fica registrada.": "Student and staff ID numbers are masked, and every reveal is logged.",
  "Na análise de segurança, a IA recebe os dados sem nomes nem matrículas.": "For the security analysis, the AI receives the data without names or ID numbers.",
  "O que ele ainda não detecta": "What it doesn't detect yet",
  "Uma senha roubada usada no horário permitido, em uma máquina comum, passa como normal. Os registros ficam em arquivos de texto, sem verificação de integridade.": "A stolen password used during allowed hours, on an ordinary machine, passes as normal. Records are kept in text files, with no integrity check.",
  "C++ e Arduino": "C++ and Arduino",
  "Pessoas com deficiência visual precisam saber quando é seguro atravessar a rua sem depender de outra pessoa.": "Visually impaired people need to know when it is safe to cross the street without relying on someone else.",
  "A solução": "The solution",
  "Botão tátil com vibração padronizada.": "Tactile button with a standardized vibration.",
  "Alto-falante que anuncia o estado do sinal, com identidade recifense.": "Speaker that announces the signal's state, with a touch of Recife's identity.",
  "Sensor de ruído que adapta o volume ao ambiente.": "Noise sensor that adapts the volume to the surroundings.",
  "LEDs de alta visibilidade para quem tem baixa visão.": "High-visibility LEDs for people with low vision.",
  "A equipe": "The team",
  "Projeto em grupo com estudantes de Ciência da Computação e Design, aplicando o conteúdo da cadeira de Sistemas Digitais.": "Group project with Computer Science and Design students, applying what we learned in the Digital Systems course.",

  // Stack
  "Tecnologias e áreas de foco de Tiago Oliveira.": "Tiago Oliveira's technologies and areas of focus.",
  "As tecnologias que uso e as áreas em que estou me aprofundando.": "The technologies I use and the areas I'm digging deeper into.",
  "Tecnologias": "Technologies",
  "Linguagens": "Languages",
  "Cloud e containers": "Cloud and containers",
  "Sistema e ferramentas": "System and tools",
  "Foco dos estudos": "Study focus",
  "Linha de comando e administração de sistemas.": "Command line and system administration.",
  "Redes": "Networking",
  "Fundamentos de redes.": "Networking fundamentals.",
  "Segurança web": "Web security",
  "Vulnerabilidades comuns e defesas.": "Common vulnerabilities and defenses.",
  "Pentest": "Pentesting",
  "Noções básicas de segurança ofensiva.": "Offensive security basics.",
  "Fundamentos de computação em nuvem.": "Cloud computing fundamentals.",
  "Containers e deploy.": "Containers and deployment.",

  // Sobre
  "Sobre mim | Tiago Oliveira": "About me | Tiago Oliveira",
  "Sobre Tiago Oliveira, estudante de Ciência da Computação em Recife.": "About Tiago Oliveira, Computer Science student in Recife, Brazil.",
  "Construindo uma base sólida em segurança, cloud e tecnologia.": "Building a solid foundation in security, cloud and technology.",
  "Sobre mim": "About me",
  "Sou estudante do 1º período de Ciência da Computação e moro em Recife.": "I'm a first-semester Computer Science student living in Recife, Brazil.",
  "Busco um estágio ou posição júnior onde eu possa aplicar o que estou aprendendo e continuar crescendo na área.": "I'm looking for an internship or junior position where I can apply what I'm learning and keep growing in the field.",
  "Trajetória de estudo": "Study path",
  "Ciência da Computação": "Computer Science",
  "Estou no 1º período. Foi na cadeira de Sistemas Digitais que participei do": "I'm in my first semester. It was in the Digital Systems course that I took part in",
  "Jornada em segurança": "Security journey",
  "Pratico laboratórios hands-on de Linux, redes, segurança web e pentest no TryHackMe.": "I practice with hands-on Linux, networking, web security and pentesting labs on TryHackMe.",
  "Ver perfil no TryHackMe": "View TryHackMe profile",
  "Estudo fundamentos de computação em nuvem na AWS, containers e deploy com Docker.": "I study cloud computing fundamentals on AWS, plus containers and deployment with Docker.",

  // Contato
  "Contato | Tiago Oliveira": "Contact | Tiago Oliveira",
  "Contato de Tiago Oliveira: LinkedIn, e-mail, GitHub e TryHackMe.": "Contact Tiago Oliveira: LinkedIn, email, GitHub and TryHackMe.",
  "Vamos conversar?": "Let's talk",
  "Estou em busca de estágio ou vaga júnior em segurança, cloud e tecnologia.": "I'm looking for an internship or junior role in security, cloud and technology."
};

let idioma = "pt";
const traduzir = texto => (idioma === "en" && INGLES[texto]) || texto;

const lerIdioma = () => {
  try { return localStorage.getItem("idioma") === "en" ? "en" : "pt"; }
  catch { return idioma; } // armazenamento bloqueado pelo navegador
};

// Guarda o português de cada texto e atributo para poder voltar a ele
const traduziveis = [];
const guardar = (original, escrever) => {
  const chave = original.trim().replace(/\s+/g, " ");
  if (Object.hasOwn(INGLES, chave)) {
    traduziveis.push(() => escrever(idioma === "en" ? original.replace(original.trim(), () => INGLES[chave]) : original));
  }
};

const textos = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
while (textos.nextNode()) {
  const no = textos.currentNode;
  // O resultado do simulador é escrito pelo script.js
  if (!no.parentElement.closest("script, style, #veredito, #hora-valor")) guardar(no.data, valor => { no.data = valor; });
}
for (const atributo of ["alt", "aria-label", "content"]) {
  for (const el of document.querySelectorAll(`[${atributo}]`)) {
    guardar(el.getAttribute(atributo), valor => el.setAttribute(atributo, valor));
  }
}

const botaoIdioma = document.getElementById("idioma");
const aplicarIdioma = novo => {
  idioma = novo;
  document.documentElement.lang = idioma === "en" ? "en" : "pt-BR"; // o CSS destaca o idioma atual no botão
  traduziveis.forEach(atualizar => atualizar());
  document.dispatchEvent(new Event("idioma"));
};

botaoIdioma.addEventListener("click", () => {
  aplicarIdioma(idioma === "en" ? "pt" : "en");
  try { localStorage.setItem("idioma", idioma); } catch {}
});
// Ao voltar pelo navegador, respeita a escolha feita em outra página
addEventListener("pageshow", e => { if (e.persisted) aplicarIdioma(lerIdioma()); });

if (lerIdioma() === "en") aplicarIdioma("en");
