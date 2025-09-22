const toggleBtn = document.getElementById("toggleBtn");
const body = document.body;


if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  toggleBtn.textContent = "Switch to Light Mode";
} else {
  toggleBtn.textContent = "Switch to Dark Mode";
}


toggleBtn.onclick = function () {
  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    toggleBtn.textContent = "Switch to Light Mode";
  } else {
    localStorage.setItem("theme", "light");
    toggleBtn.textContent = "Switch to Dark Mode";
  }
};
