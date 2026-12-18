const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const chips = document.querySelectorAll(".chip");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((item) => item.classList.remove("is-active"));
    chip.classList.add("is-active");

    const day = chip.dataset.day;
    document.body.className = document.body.className
      .split(" ")
      .filter((cls) => !cls.startsWith("filter-"))
      .join(" ");

    if (day && day !== "all") {
      document.body.classList.add(`filter-${day}`);
    }

    document.querySelectorAll(".schedule tbody tr").forEach((row) => {
      if (!day || day === "all") {
        row.hidden = false;
        return;
      }
      const cell = row.querySelector(`td[data-col="${day}"]`);
      row.hidden = !(cell && cell.textContent.trim());
    });
  });
});

window.addEventListener("scroll", () => {
  document.querySelector(".site-header")?.classList.toggle("is-scrolled", window.scrollY > 8);
});
