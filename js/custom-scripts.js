let navLinks = document.querySelectorAll('.nav-link');

  navLinks.forEach(link => {
    link.addEventListener('click', function() {
      navLinks.forEach(l => l.classList.remove('active'));
      this.classList.add('active');
    });
  });

let contactForm = document.getElementById("contact-form");
let formSpinner = document.getElementById("formSpinner");
let formAlert = document.getElementById("formAlert");

contactForm.addEventListener("submit", function (e) {
  e.preventDefault(); 

  formSpinner.classList.remove("d-none");

  setTimeout(() => {
    formSpinner.classList.add("d-none");

    formAlert.classList.remove("d-none", "fade");
    formAlert.classList.add("show");

    contactForm.reset();
  }, 2000);
});