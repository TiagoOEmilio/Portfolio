# Portfólio - Tiago Oliveira

## Sobre mim

Sou Tiago Oliveira, estudante do 1º período de Ciência da Computação em Recife, Brasil. Estou construindo uma base sólida em segurança da informação, cibersegurança e cloud computing, e busco um estágio ou uma posição júnior onde possa aplicar o que aprendo e continuar crescendo na área.

Atualmente tenho foco em Linux, redes, segurança web, noções de pentest, AWS e Docker.

- LinkedIn: https://www.linkedin.com/in/tiagooemilio/
- GitHub: https://github.com/TiagoOEmilio
- TryHackMe: https://tryhackme.com/p/tiago.o.emilio
- E-mail: tiago.o.emilio@gmail.com

## Sobre o site

Este portfólio reúne o meu perfil, as tecnologias que utilizo, os meus projetos e os canais de contato. O site é composto por cinco páginas que compartilham o mesmo menu de navegação, com indicação da página atual.

| Página | Arquivo | Conteúdo |
| --- | --- | --- |
| Início | `index.html` | Apresentação, localização e atalhos para as demais páginas |
| Sobre | `sobre.html` | Resumo pessoal, objetivo profissional e dados gerais |
| Stack | `stack.html` | Tecnologias utilizadas e áreas de foco atual |
| Projetos | `projetos.html` | Projetos publicados no GitHub e jornada de estudos em segurança |
| Contato | `contato.html` | LinkedIn, e-mail, GitHub e TryHackMe |

Principais decisões de construção:

- Estrutura com tags semânticas (`header`, `nav`, `main`, `section`, `article`, `footer`).
- Layout organizado com Flexbox e Grid, adaptável a desktop e dispositivos móveis.
- Paleta de cores definida por variáveis CSS: base quase preta, roxo e lilás como cores principais, coral nos detalhes, verde apenas na seção do SentinelaLog e bege da logo no card do Noisy Light.
- Um arquivo de estilos e dois de script (`script.js` e `idioma.js`) compartilhados por todas as páginas.
- Botão no menu para alternar entre português e inglês, com a escolha salva no navegador.
- Texto alternativo na imagem de perfil e links externos com `rel="noopener"`.

Estrutura de arquivos:

```
.
├── index.html
├── sobre.html
├── stack.html
├── projetos.html
├── contato.html
├── style.css
├── script.js
├── idioma.js
├── img/
└── README.md
```

## Ferramentas utilizadas

- **HTML5:** estrutura e conteúdo das páginas.
- **CSS3:** estilização, Flexbox, Grid, variáveis CSS, media queries e transições.
- **JavaScript:** simulador de risco do SentinelaLog, rosa dos ventos que acelera ao trocar de página e atualização automática do ano no rodapé.
- **Git e GitHub:** versionamento e hospedagem do código.
- **Visual Studio Code:** editor utilizado no desenvolvimento.