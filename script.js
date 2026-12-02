// Efeito de digitação
const words = ["Cibersegurança", "Linux", "Pentest", "AWS e Docker"];
const el = document.getElementById("typed");
let w = 0, c = 0, del = false;
function type() {
  const word = words[w];
  el.textContent = word.slice(0, c);
  if (!del && c === word.length) { del = true; return setTimeout(type, 1400); }
  if (del && c === 0) { del = false; w = (w + 1) % words.length; }
  c += del ? -1 : 1;
  setTimeout(type, del ? 45 : 90);
}
type();

// Menu mobile
const menu = document.getElementById("menu");
document.getElementById("burger").onclick = () => menu.classList.toggle("open");
menu.querySelectorAll("a").forEach(a => a.onclick = () => menu.classList.remove("open"));

// Animação ao rolar
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach(s => io.observe(s));

// Ano do rodapé
document.getElementById("year").textContent = new Date().getFullYear();
