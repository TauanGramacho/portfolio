const typedText = document.getElementById("typed-text");
const downloadCv = document.getElementById("download-cv");

const phrases = [
  "Engenharia de software com base forte em dados, automação e entrega.",
  "Full stack, integrações, banco de dados e produto com visão prática.",
  "Software bom é o que resolve problema real e continua sustentável."
];

let phraseIndex = 0;
let letterIndex = 0;
let deleting = false;

function loopTyping() {
  if (!typedText) {
    return;
  }

  const current = phrases[phraseIndex];
  typedText.textContent = current.slice(0, letterIndex);

  if (!deleting && letterIndex < current.length) {
    letterIndex += 1;
    setTimeout(loopTyping, 42);
    return;
  }

  if (deleting && letterIndex > 0) {
    letterIndex -= 1;
    setTimeout(loopTyping, 24);
    return;
  }

  deleting = !deleting;

  if (!deleting) {
    phraseIndex = (phraseIndex + 1) % phrases.length;
  }

  setTimeout(loopTyping, deleting ? 1200 : 220);
}

loopTyping();

if (downloadCv) {
  downloadCv.addEventListener("click", async (event) => {
    event.preventDefault();

    try {
      const response = await fetch(downloadCv.getAttribute("href"));
      const blob = await response.blob();
      const objectUrl = URL.createObjectURL(blob);
      const tempLink = document.createElement("a");

      tempLink.href = objectUrl;
      tempLink.download = "curriculo-tauan-gramacho.pdf";
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
      URL.revokeObjectURL(objectUrl);
    } catch (error) {
      window.open(downloadCv.href, "_blank", "noopener");
    }
  });
}
