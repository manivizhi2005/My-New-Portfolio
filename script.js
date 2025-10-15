// 🌟 Typing Effect for Hero
const text = "Hi, I'm Manivizhi 👋 | Web Developer | Data Analyst";
let i = 0;
function typing() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(typing, 100);
  }
}
typing();

// 🌗 Dark Mode Toggle
const toggle = document.getElementById("mode-toggle");
if(toggle){
  toggle.addEventListener("change", () => {
    document.body.classList.toggle("dark");
  });
}

// 🪄 Project Details Popup
const popup = document.getElementById("popup");
const popupTitle = document.getElementById("popup-title");
const popupPoints = document.getElementById("popup-points");

function showDetails(id) {
  popup.style.display = "flex";
  popupPoints.innerHTML = "";

  let title = "";
  let points = [];

  switch(id) {
    case 1:
      title = "Automated Scheduling & Smart Reminder System";
      points = [
        "Built using Python, HTML, SQL.",
        "Automates event scheduling & reminders.",
        "Email & WhatsApp notifications.",
        "Admin dashboard for management.",
        "Reduces missed events."
      ];
      break;
    case 2:
      title = "Internship Tracking System";
      points = [
        "Tracks internship progress digitally.",
        "Built with PHP & MySQL.",
        "Admin login & reports.",
        "Transparency & accuracy.",
        "Simplifies college management."
      ];
      break;
    case 3:
      title = "Photo Studio Website";
      points = [
        "Built with HTML, CSS, JS.",
        "Modern gallery & slideshow.",
        "Responsive design.",
        "Online contact form.",
        "Showcases portfolio."
      ];
      break;
    case 4:
      title = "Food Delivery App (Figma Design)";
      points = [
        "Figma designed UI.",
        "Login, menu, order & payment pages.",
        "Clean user flow.",
        "Focus on visuals.",
        "Designed for mobile platforms."
      ];
      break;
    default:
      title = "Project Details";
      points = ["No details available."];
  }

  popupTitle.innerText = title;
  points.forEach(p => {
    const li = document.createElement("li");
    li.innerText = p;
    popupPoints.appendChild(li);
  });
}

function closePopup() {
  popup.style.display = "none";
}

// Optional: Close popup when clicking outside the content
window.addEventListener("click", (e) => {
  if(e.target === popup){
    closePopup();
  }
});

// 🌟 Animate Circular Skill Bars
document.querySelectorAll('.skill').forEach(skill => {
  const circle = skill.querySelector('circle:last-child');
  const percent = circle.getAttribute('data-percent');
  const color = circle.getAttribute('data-color');

  // Set stroke color
  circle.style.stroke = color;

  // Animate stroke dashoffset
  setTimeout(() => {
    const offset = 283 - (283 * percent / 100);
    circle.style.strokeDashoffset = offset;
  }, 300);

  // Animate inner text percentage
  const percentText = skill.querySelector('.percent');
  let count = 0;
  const interval = setInterval(() => {
    if (count <= percent) {
      percentText.innerText = count + '%';
      count++;
    } else {
      clearInterval(interval);
    }
  }, 15);
});

// 🌟 Animate linear progress bars on page load
document.querySelectorAll('.progress').forEach(bar => {
  const width = bar.style.width;
  bar.style.width = '0';
  setTimeout(() => { bar.style.width = width; }, 200);
});

// 📩 Contact Form EmailJS Integration
// Replace with your EmailJS credentials
// Initialize EmailJS
// Initialize EmailJS with your public key
emailjs.init("YOUR_USER_ID"); // Replace with your EmailJS Public Key
emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
const contactForm = document.getElementById("contact-form");

contactForm.addEventListener("submit", function(e){
  e.preventDefault(); // Prevent page reload

  emailjs.sendForm("YOUR_SERVICE_ID", "YOUR_TEMPLATE_ID", this)
    .then(() => {
      alert("Message sent successfully! ✅");
      contactForm.reset(); // Clear form after sending
    })
    .catch((err) => {
      console.error("EmailJS error:", err);
      alert("Error sending message. Check console for details.");
    });
});
