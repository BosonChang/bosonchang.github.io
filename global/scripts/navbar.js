// Load Navbar and Footer; a page may omit either mount
function load(name) {
  const mount = document.getElementById(name);
  if (!mount) return;
  fetch(`/global/elements/${name}.html`)
    .then(response => response.text())
    .then(data => {
      mount.innerHTML = data;
    })
    .catch(error => console.error(`Failed to load ${name}:`, error));
}

document.addEventListener("DOMContentLoaded", () => {
  load("navbar");
  load("footer");
});

// Portrait menu button (the button arrives with the fetched fragment)
document.addEventListener("click", (event) => {
  const button = event.target.closest("#menu-toggle");
  if (!button) return;
  const open = document.getElementById("navlist").classList.toggle("open");
  button.setAttribute("aria-expanded", String(open));
});
