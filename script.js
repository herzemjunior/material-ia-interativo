let miaiStep = 0;

const miaiMessages = [
  "Vamos começar observando como a IA pode participar da criação de materiais didáticos digitais.",
  "Aqui o professor ganha poder de escolha: formato, linguagem, exemplos, profundidade e adaptação para diferentes perfis.",
  "Aqui entra a IA como apoio criativo: ela pode sugerir, reorganizar, resumir, criar questões e adaptar explicações.",
  "Essa é a provocação: se podemos criar materiais mais dinâmicos e acessíveis, por que continuar fazendo tudo do mesmo jeito?",
  "Síntese final: a IA não substitui o professor. Ela amplia sua capacidade de criar experiências mais significativas."
];

const panels = document.querySelectorAll(".miai-panel");
const bubble = document.getElementById("miaiBubble");
const avatar = document.getElementById("miaiAvatar");
const progress = document.getElementById("miaiProgress");
const stepText = document.getElementById("miaiStepText");
const nextBtn = document.getElementById("miaiNext");
const prevBtn = document.getElementById("miaiPrev");

function miaiRender() {
  panels.forEach((panel, index) => {
    panel.classList.toggle("active", index === miaiStep);
  });

  bubble.textContent = miaiMessages[miaiStep];
  progress.style.width = ((miaiStep + 1) / panels.length) * 100 + "%";
  stepText.textContent = "Etapa " + (miaiStep + 1) + " de " + panels.length;

  prevBtn.disabled = miaiStep === 0;
  nextBtn.textContent = miaiStep === panels.length - 1 ? "Concluir" : "Próxima ideia";

  avatar.classList.add("talk");

  setTimeout(() => {
    avatar.classList.remove("talk");
  }, 420);
}

nextBtn.addEventListener("click", () => {
  if (miaiStep < panels.length - 1) {
    miaiStep++;
    miaiRender();
  } else {
    bubble.textContent = "Reflexão concluída! Agora siga para a próxima atividade da disciplina.";
    nextBtn.disabled = true;
  }
});

prevBtn.addEventListener("click", () => {
  if (miaiStep > 0) {
    miaiStep--;
    nextBtn.disabled = false;
    miaiRender();
  }
});

miaiRender();