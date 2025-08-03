document.getElementById("registrationForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const message = document.getElementById("formMessage");
  message.textContent = "Thank you for registering! We'll be in touch soon.";
  message.style.color = "green";
  this.reset();
});
