// Highlight active menu
const links = document.querySelectorAll("nav a");

links.forEach(link => {
  if (link.href === window.location.href) {
    link.style.color = "#00d4ff";
    link.style.fontWeight = "bold";
  }
});

// Simple welcome message
window.onload = () => {
  console.log("Welcome to Car Rental Website 🚗");
};
