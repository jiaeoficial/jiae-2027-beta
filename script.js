const PROPOSALS_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSeqi-7-JmTWKV4jU6GQ3FGuFmlylQqQZBObBr0c_tOdlqsSAQ/viewform?usp=dialog";

const proposalLink = document.querySelector("#proposal-link");
const formStatus = document.querySelector("#form-status");

if (PROPOSALS_FORM_URL) {
  try {
    const formUrl = new URL(PROPOSALS_FORM_URL);

    if (formUrl.protocol === "http:" || formUrl.protocol === "https:") {
      proposalLink.href = formUrl.href;
      proposalLink.target = "_blank";
      proposalLink.rel = "noopener";
      proposalLink.removeAttribute("aria-disabled");
      proposalLink.removeAttribute("role");
      proposalLink.textContent = "Enviar propuesta";
      formStatus.textContent = "Completá el formulario para enviar tu propuesta.";
    }
  } catch {
    formStatus.textContent = "El enlace del formulario aún no está configurado.";
  }
}

const countdown = document.querySelector("#event-countdown");

if (countdown) {
  const eventStart = new Date("2027-05-06T00:00:00-03:00").getTime();
  const daysOutput = document.querySelector("#countdown-days");
  const hoursOutput = document.querySelector("#countdown-hours");
  const minutesOutput = document.querySelector("#countdown-minutes");
  const countdownLabel = document.querySelector("#countdown-label");
  let countdownTimer;

  function updateCountdown() {
    const remaining = Math.max(0, eventStart - Date.now());
    const days = Math.floor(remaining / 86_400_000);
    const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
    const minutes = Math.floor((remaining % 3_600_000) / 60_000);

    daysOutput.textContent = String(days).padStart(3, "0");
    hoursOutput.textContent = String(hours).padStart(2, "0");
    minutesOutput.textContent = String(minutes).padStart(2, "0");

    if (remaining === 0) {
      countdownLabel.textContent = "¡Las jornadas ya comenzaron!";
      if (countdownTimer) {
        window.clearInterval(countdownTimer);
      }
    }
  }

  updateCountdown();
  if (eventStart > Date.now()) {
    countdownTimer = window.setInterval(updateCountdown, 60_000);
  }
}
