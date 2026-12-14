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
