const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
    menuButton.textContent = isOpen ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Abrir menu");
      menuButton.textContent = "☰";
    });
  });
}

// Ao clicar em um pacote, o formulário já seleciona o serviço correspondente.
document.querySelectorAll("[data-service]").forEach((link) => {
  link.addEventListener("click", () => {
    const select = document.querySelector("#tipo");
    if (select) {
      const option = [...select.options].find((item) => item.text === link.dataset.service);
      if (option) select.value = option.value;
    }
  });
});


// Formulário estático: valida os campos e prepara a mensagem no WhatsApp.
const contactForm = document.querySelector("#contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const tipo = document.querySelector("#tipo").value;
    const detalhes = document.querySelector("#detalhes").value.trim();
    const mensagem = `Olá, Luis! Meu nome é ${nome}.\nE-mail: ${email}\nTenho interesse em: ${tipo}.\nDetalhes: ${detalhes}`;
    const url = `https://wa.me/5553984580228?text=${encodeURIComponent(mensagem)}`;
    const feedback = document.querySelector("#form-feedback");
    feedback.textContent = "Mensagem preparada. Abrindo o WhatsApp em uma nova aba...";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

const yearElement = document.querySelector("#current-year");
if (yearElement) yearElement.textContent = new Date().getFullYear();
