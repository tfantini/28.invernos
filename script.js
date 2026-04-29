const packsContainer = document.getElementById("packs");

const hoje = new Date();
const inicio = new Date("2026-04-01"); // ALTERA AQUI

const mensagens = [
  "Dia 1 💜 Você é incrível",
  "Dia 2 💌 Eu amo seu sorriso",
  "Dia 3 🎵 Essa música me lembra você",
  "Dia 4 💭 Penso em você mais do que imagina",
  "Dia 5 💖 Seu abraço é meu lugar favorito",
  "Dia 6 ✨ Você ilumina tudo",
  "Dia 7 💌 Metade do caminho",
  "Dia 8 💭 Saudade já",
  "Dia 9 💖 Você é especial",
  "Dia 10 🎁 Surpresa vindo aí",
  "Dia 11 💜 Amo cada detalhe seu",
  "Dia 12 💌 Você me faz bem",
  "Dia 13 💭 Meu pensamento favorito",
  "Dia 14 💖 Nosso momento",
  "Dia 15 ✨ Você é única",
  "Dia 16 💌 Só melhora",
  "Dia 17 💭 Eu escolheria você de novo",
  "Dia 18 💖 Sempre",
  "Dia 19 🎵 Nossa trilha sonora",
  "Dia 20 💜 Quase lá",
  "Dia 21 💌 Você é meu caos favorito",
  "Dia 22 💭 E minha paz também",
  "Dia 23 💖 Não canso de você",
  "Dia 24 ✨ Nem um pouco",
  "Dia 25 💌 Tá chegando",
  "Dia 26 💭 Ansioso",
  "Dia 27 💖 Muito",
  "Dia 28 🎁 Surpresa final 💥"
];

function diasPassados() {
  const diff = hoje - inicio;
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

/* CRIAR BOOSTERS */
for (let i = 0; i < 28; i++) {
  const pack = document.createElement("div");
  pack.classList.add("pack");

  const liberado = i <= diasPassados();

  if (!liberado) {
    pack.classList.add("locked");
  }

  pack.innerText = `Booster ${i + 1}`;

  pack.onclick = () => {
    if (!liberado) return;
    abrirBooster(i);
  };

  packsContainer.appendChild(pack);
}

/* ANIMAÇÃO */
function abrirBooster(index) {
  const anim = document.getElementById("booster-animation");
  const flash = document.querySelector(".flash");
  const cardsContainer = document.querySelector(".cards");

  anim.classList.remove("hidden");
  cardsContainer.innerHTML = "";

  setTimeout(() => {
    flash.classList.add("active");
  }, 800);

  setTimeout(() => {
    for (let i = 0; i < 3; i++) {
      const card = document.createElement("div");
      card.classList.add("card-reveal");

      setTimeout(() => {
        card.innerText = mensagens[index];
      }, 200);

      cardsContainer.appendChild(card);
    }
  }, 1200);

  setTimeout(() => {
    anim.classList.add("hidden");
    flash.classList.remove("active");

    document.getElementById("content").innerText = mensagens[index];
    document.getElementById("modal").classList.remove("hidden");
  }, 2500);
}

function fechar() {
  document.getElementById("modal").classList.add("hidden");
}