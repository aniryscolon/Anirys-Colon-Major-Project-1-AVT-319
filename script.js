const menu = document.getElementById("primary-menu");

// Create a simple button
const button = document.createElement("button");
button.textContent = "Menu";
button.className = "nav-toggle";
button.setAttribute("aria-expanded", "false");
button.setAttribute("aria-controls", "primary-menu");

document.querySelector("nav").prepend(button);

// When clicked, show/hide menu
button.addEventListener("click", () => {
  const open = button.getAttribute("aria-expanded") === "true";
  button.setAttribute("aria-expanded", !open);
  menu.classList.toggle("open");
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener("click", (e) => {
    const section = document.querySelector(link.getAttribute("href"));
    if (section) {
      e.preventDefault();
      section.scrollIntoView({ behavior: "smooth" });
    }
  });
});

const images = document.querySelectorAll(".project img");

// Make a background box
const lightbox = document.createElement("div");
lightbox.id = "lightbox";
lightbox.style.position = "fixed";
lightbox.style.top = 0;
lightbox.style.left = 0;
lightbox.style.width = "100%";
lightbox.style.height = "100%";
lightbox.style.background = "rgba(0,0,0,0.8)";
lightbox.style.display = "none";
lightbox.style.justifyContent = "center";
lightbox.style.alignItems = "center";
lightbox.style.zIndex = "999";
document.body.appendChild(lightbox);

// Image inside the lightbox
const lbImg = document.createElement("img");
lbImg.style.maxWidth = "90%";
lbImg.style.borderRadius = "0.5em";
lightbox.appendChild(lbImg);

// Open when clicking an image
images.forEach(img => {
  img.addEventListener("click", () => {
    lbImg.src = img.src;
    lightbox.style.display = "flex";
  });
});

// Close when clicking anywhere
lightbox.addEventListener("click", () => {
  lightbox.style.display = "none";
});

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  if (!name.value || !email.value || !message.value) {
    e.preventDefault();
    alert("Please fill in all required fields.");
  }
});