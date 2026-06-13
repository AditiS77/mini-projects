/* EMAILJS INIT */
emailjs.init("YOUR_PUBLIC_KEY"); // from EmailJS dashboard

const form = document.getElementById("contact-form");
const status = document.getElementById("status");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  status.innerText = "Sending...";

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      status.innerText = "Message sent successfully ✅";
      form.reset();
    })
    .catch(() => {
      status.innerText = "Failed to send message ❌";
    });
});