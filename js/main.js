document.addEventListener("DOMContentLoaded", function () {
  var themeToggle = document.getElementById("themeToggle");
  var htmlEl = document.documentElement;

  var savedTheme = localStorage.getItem("portfolio-theme");
  if (savedTheme) {
    htmlEl.setAttribute("data-bs-theme", savedTheme);
    themeToggle.textContent = savedTheme === "dark" ? "Light Mode" : "Dark Mode";
  }

  themeToggle.addEventListener("click", function () {
    var current = htmlEl.getAttribute("data-bs-theme");
    var next = current === "dark" ? "light" : "dark";
    htmlEl.setAttribute("data-bs-theme", next);
    localStorage.setItem("portfolio-theme", next);
    themeToggle.textContent = next === "dark" ? "Light Mode" : "Dark Mode";
  });

  var contactForm = document.getElementById("contactForm");
  var formFeedback = document.getElementById("formFeedback");

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var nameVal = document.getElementById("nameInput").value.trim();
    var emailVal = document.getElementById("emailInput").value.trim();
    var msgVal = document.getElementById("messageInput").value.trim();

    if (!nameVal || !emailVal || !msgVal) {
      formFeedback.textContent = "Please fill out all fields before submitting.";
      formFeedback.className = "mt-3 text-center fw-semibold text-danger";
      return;
    }

    formFeedback.textContent = "Thank you, " + nameVal + "! Your message has been validated.";
    formFeedback.className = "mt-3 text-center fw-semibold text-success";
    contactForm.reset();
  });
});
