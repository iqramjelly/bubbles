const toggleButton = document.querySelector("#flavor-toggle");
const flavorGrid = document.querySelector("#flavor-grid");
const signupForm = document.querySelector("#signup-form");
const formNote = document.querySelector("#form-note");

if (toggleButton && flavorGrid) {
  toggleButton.addEventListener("click", () => {
    flavorGrid.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

if (signupForm && formNote) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const email = new FormData(signupForm).get("email");
    formNote.textContent = `You're on the list, ${email}. Bubbles will reach out before launch.`;
    formNote.classList.add("success");
    signupForm.reset();
  });
}

const observer = new IntersectionObserver(
  (entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    }
  },
  { threshold: 0.12 }
);

for (const element of document.querySelectorAll(".section, .hero-copy, .hero-stage")) {
  element.classList.add("reveal");
  observer.observe(element);
}
