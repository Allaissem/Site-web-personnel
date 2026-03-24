document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  const nom = form.querySelector('input[name="nom"]');
  const email = form.querySelector('input[name="email"]');
  const sujet = form.querySelector('input[name="sujet"]');
  const message = form.querySelector('textarea[name="message"]');

  function showError(input, message) {
    input.style.borderColor = "red";
    
    let error = input.parentElement.querySelector(".error-msg");
    if (!error) {
      error = document.createElement("small");
      error.classList.add("error-msg");
      error.style.color = "red";
      input.parentElement.appendChild(error);
    }
    error.textContent = message;
  }

  function clearError(input) {
    input.style.borderColor = "";
    const error = input.parentElement.querySelector(".error-msg");
    if (error) error.remove();
  }

  function validateEmail(emailValue) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailValue);
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    let isValid = true;

    // NOM
    if (nom.value.trim() === "") {
      showError(nom, "Le nom est requis");
      isValid = false;
    } else {
      clearError(nom);
    }

    // EMAIL
    if (email.value.trim() === "") {
      showError(email, "Email requis");
      isValid = false;
    } else if (!validateEmail(email.value)) {
      showError(email, "Email invalide");
      isValid = false;
    } else {
      clearError(email);
    }

    // SUJET
    if (sujet.value.trim() === "") {
      showError(sujet, "Sujet requis");
      isValid = false;
    } else {
      clearError(sujet);
    }

    // MESSAGE
    if (message.value.trim() === "") {
      showError(message, "Message requis");
      isValid = false;
    } else if (message.value.length < 10) {
      showError(message, "Message trop court");
      isValid = false;
    } else {
      clearError(message);
    }

    // SI TOUT EST BON
    if (isValid) {
      alert("Message envoyé avec succès 🚀");

      // reset form
      form.reset();
    }
  });
});


  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        // Animate skill bars
        e.target.querySelectorAll('.skill-fill').forEach(bar => {
          bar.style.width = bar.dataset.width + '%';
        });
      }
    });
  }, { threshold: 0.12 });

  reveals.forEach(r => observer.observe(r));

