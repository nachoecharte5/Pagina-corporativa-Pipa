const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");
const currentYear = document.getElementById("currentYear");
const contactForm = document.getElementById("contactForm");
const whatsappFloat = document.getElementById("whatsappFloat");

const whatsappNumber = "5584991792958"; 

window.addEventListener("scroll", () => {
  if (header) {
    if (window.scrollY > 20) {
      header.classList.add("scrolled");
    } else {
      header.classList.remove("scrolled");
    }
  }
});

function openMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.add("active");
  menuToggle.classList.add("active");
  document.body.classList.add("menu-open");
}

function closeMenu() {
  if (!nav || !menuToggle) return;
  nav.classList.remove("active");
  menuToggle.classList.remove("active");
  document.body.classList.remove("menu-open");
}

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    const isActive = nav.classList.contains("active");
    if (isActive) {
      closeMenu();
    } else {
      openMenu();
    }
  });
}

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    closeMenu();
  });
});

document.addEventListener("click", (event) => {
  if (!nav || !menuToggle) return;
  const clickedInsideNav = nav.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideNav && !clickedToggle && nav.classList.contains("active")) {
    closeMenu();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeMenu();
  }
});

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.15,
  }
);

revealElements.forEach((element) => revealObserver.observe(element));

function buildWhatsAppMessage(data) {
  return `Hola, soy ${data.nombre}.
Mi email es: ${data.email}.
Tipo de inversión: ${data.tipo}.
Mensaje: ${data.mensaje}`;
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nombre = document.getElementById("nombre")?.value.trim() || "";
    const email = document.getElementById("email")?.value.trim() || "";
    const tipo = document.getElementById("tipo")?.value.trim() || "";
    const mensaje = document.getElementById("mensaje")?.value.trim() || "";

    const text = buildWhatsAppMessage({
      nombre,
      email,
      tipo,
      mensaje,
    });

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  });
}

if (whatsappFloat) {
  const floatMessage = encodeURIComponent(
    "Hola, quisiera recibir asesoramiento sobre oportunidades de inversión en Pipa."
  );

  whatsappFloat.href = `https://wa.me/${whatsappNumber}?text=${floatMessage}`;
}