
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const panel = document.querySelector("#extra-menu");
  if (toggle && panel) {
    toggle.addEventListener("click", () => {
      const open = panel.hidden;
      panel.hidden = !open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close more pages" : "Open more pages");
      toggle.textContent = open ? "×" : "☰";
    });
    document.addEventListener("click", (event) => {
      if (!panel.hidden && !panel.contains(event.target) && !toggle.contains(event.target)) {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !panel.hidden) {
        panel.hidden = true;
        toggle.setAttribute("aria-expanded", "false");
        toggle.textContent = "☰";
        toggle.focus();
      }
    });
  }

  const pages = [
    ["index.html", "Home"],
    ["history.html", "History"],
    ["legends.html", "Legends"],
    ["rivalries.html", "Rivalries"],
    ["faq.html", "FAQ"]
  ];
  const currentFile = location.pathname.split("/").pop() || "index.html";
  const currentIndex = Math.max(0, pages.findIndex(page => page[0] === currentFile));
  const previous = pages[currentIndex - 1];
  const next = currentIndex === pages.length - 1 ? pages[0] : pages[currentIndex + 1];
  const main = document.querySelector("main");
  if (main) {
    const directory = document.createElement("nav");
    directory.className = "page-directory";
    directory.setAttribute("aria-label", "Page navigation");
    directory.innerHTML = previous
      ? `<a href="${previous[0]}">← Previous: ${previous[1]}</a>`
      : `<span class="disabled" aria-hidden="true">← Previous</span>`;
    directory.innerHTML += next
      ? `<a href="${next[0]}">Next: ${next[1]} →</a>`
      : `<span class="disabled" aria-hidden="true">Next →</span>`;
    main.appendChild(directory);
  }
  document.querySelectorAll(".faq-question").forEach(button => {
    button.addEventListener("click", () => {
      const item = button.closest(".faq-item");
      const open = item.classList.toggle("open");
      button.setAttribute("aria-expanded", String(open));
      const icon = button.querySelector(".faq-icon");
      if (icon) icon.textContent = open ? "−" : "+";
    });
  });
});
