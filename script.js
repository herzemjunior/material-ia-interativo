let iaxCurrentStep = 0;

const iaxMessages = [
  "Ótimo! Primeiro observe como a Inteligência Artificial se conecta à criação de materiais digitais.",
  "Agora pense nas escolhas pedagógicas: formato, linguagem, exemplos, profundidade e perfil dos estudantes.",
  "Perceba que a IA pode ajudar em várias etapas: sugerir, reorganizar, resumir e adaptar.",
  "Aqui está a provocação: será que ainda faz sentido produzir materiais sempre do mesmo jeito?",
  "Excelente! A ideia principal é usar IA para tornar o ensino mais criativo, eficiente e conectado aos estudantes."
];

function iaxNextStep() {
  const steps = document.querySelectorAll(".iax-step");
  const bubble = document.getElementById("iaxBubble");
  const avatar = document.getElementById("iaxAvatar");
  const button = document.getElementById("iaxNextBtn");
  const progress = document.getElementById("iaxProgressBar");

  iaxCurrentStep++;

  if (iaxCurrentStep < steps.length) {
    steps[iaxCurrentStep].classList.add("visible");

    bubble.innerHTML = iaxMessages[iaxCurrentStep];

    progress.style.width = ((iaxCurrentStep + 1) / steps.length) * 100 + "%";

    avatar.classList.add("move");

    setTimeout(() => {
      avatar.classList.remove("move");
    }, 500);

    steps[iaxCurrentStep].scrollIntoView({
      behavior: "smooth",
      block: "center"
    });

    button.innerHTML = iaxCurrentStep === steps.length - 1
      ? "Concluir reflexão"
      : "Próxima ideia";
  } else {
    bubble.innerHTML = "Reflexão concluída! Agora você já percebeu como a IA pode ampliar a criação de materiais didáticos digitais.";
    button.innerHTML = "Reflexão concluída ✓";
    button.disabled = true;
    button.style.opacity = ".75";
    button.style.cursor = "default";
  }
}