// Switch between light and dark mode
const button = document.getElementById("theme");
button.addEventListener("click", () => {
  const dark = document.body.classList.toggle("dark");
  button.textContent = dark ? "Light mode" : "Dark mode";
});

// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
