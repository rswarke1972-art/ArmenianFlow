// ===== ARMENIANFLOW CONTACT FORM CONTROLLER =====

function sendMessage(event) {
  event.preventDefault();

  const status = document.getElementById("status");
  const form = document.getElementById("contactForm");
  const button = document.getElementById("btnSubmitContact");

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // ===== INPUT VALIDATION =====
  if (!name || !email || !message) {
    status.innerText = "⚠️ Please fill all fields before submitting.";
    status.style.color = "var(--color-secondary)";
    return;
  }

  // Email format validation
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    status.innerText = "⚠️ Please enter a valid email address.";
    status.style.color = "var(--color-secondary)";
    return;
  }

  // ===== LOCK UI =====
  button.disabled = true;
  button.innerText = "Sending Feedback...";
  status.innerText = "";

  const params = {
    name: name,
    email: email,
    message: `[ArmenianFlow Feedback]\n\nSender: ${name} (${email})\n\nMessage:\n${message}`
  };

  // Trigger EmailJS sending
  emailjs.send(
    "service_a7ayyfv",
    "template_4acypww",
    params
  )
  .then(() => {
    status.innerText = "✅ Feedback sent successfully! Thank you for helping us improve.";
    status.style.color = "var(--color-primary)";
    form.reset();
    
    localStorage.setItem("feedback_submitted", "true");
  })
  .catch((error) => {
    status.innerText = "❌ Failed to send message. Please check your internet connection and try again.";
    status.style.color = "var(--color-danger)";
    console.error("EmailJS Error:", error);
  })
  .finally(() => {
    button.disabled = false;
    button.innerText = "Send Message 🚀";
  });
}

// Bind Submit listener
document.getElementById("contactForm").addEventListener("submit", sendMessage);
