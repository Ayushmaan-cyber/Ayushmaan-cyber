(() => {
  const links = [...document.querySelectorAll(".nav-link")];
  const views = [...document.querySelectorAll(".view")];
  const year = document.getElementById("year");

  if (year) year.textContent = new Date().getFullYear();

  function showView(name) {
    const target = views.find(view => view.id === name);
    if (!target) return;
    views.forEach(view => view.classList.toggle("active", view === target));
    links.forEach(link => {
      const active = link.dataset.view === name;
      link.classList.toggle("active", active);
      link.setAttribute("aria-current", active ? "page" : "false");
    });
    if (window.matchMedia("(max-width: 640px)").matches) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const content = document.querySelector(".content");
      if (content) content.scrollTop = 0;
      target.scrollTop = 0;
    }
    history.replaceState(null, "", "#" + name);
  }

  links.forEach(link => link.addEventListener("click", () => showView(link.dataset.view)));
  document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => showView(button.dataset.go));
  });

  const initial = location.hash.replace("#", "");
  showView(views.some(view => view.id === initial) ? initial : "home");
})();