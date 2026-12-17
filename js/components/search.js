// Header search: finds a service, a project or an answer on the page and scrolls to it.
(() => {
  const search = document.querySelector("[data-search]");
  if (!search) return;

  const toggle = search.querySelector("[data-search-toggle]");
  const form = search.querySelector("form");
  const input = search.querySelector("input");
  const status = search.querySelector("[data-search-status]");
  const items = document.querySelectorAll("[data-searchable]");

  const open = (state) => {
    form.classList.toggle("is-open", state);
    toggle.setAttribute("aria-expanded", String(state));
    status.textContent = "";
    // The field can take focus only after it has become visible.
    if (state) setTimeout(() => input.focus(), 220);
  };

  toggle.addEventListener("click", () => open(!form.classList.contains("is-open")));

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = input.value.trim().toLowerCase();
    if (!query) return;

    const found = [...items].find((item) => item.textContent.toLowerCase().includes(query));
    if (!found) {
      status.textContent = "Nothing found on this page.";
      return;
    }

    open(false);
    found.scrollIntoView({ block: "center" });
    found.classList.add("is-found");
    found.addEventListener("animationend", () => found.classList.remove("is-found"), { once: true });
  });

  document.addEventListener("click", (event) => {
    if (!search.contains(event.target)) open(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && form.classList.contains("is-open")) {
      open(false);
      toggle.focus();
    }
  });
})();
