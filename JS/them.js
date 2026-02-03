const toggle = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme") || "dark";
body.classList.add(savedTheme);
toggle.textContent = savedTheme === "light" ? "☀️" : "🌙";

toggle.addEventListener("click", () => {
  body.classList.toggle("light");
  body.classList.toggle("dark");

  const theme = body.classList.contains("light") ? "light" : "dark";
  localStorage.setItem("theme", theme);
  toggle.textContent = theme === "light" ? "☀️" : "🌙";
});
