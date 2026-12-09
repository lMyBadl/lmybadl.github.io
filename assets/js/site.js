// Mobile navigation toggle
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector("#main-nav");

if (navToggle && mainNav) {
  document.body.classList.add("has-nav-toggle");

  const closeNav = () => {
    navToggle.setAttribute("aria-expanded", "false");
    mainNav.classList.remove("is-open");
  };

  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    mainNav.classList.toggle("is-open", !isExpanded);
  });
  mainNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      closeNav();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navToggle.getAttribute("aria-expanded") === "true") {
      closeNav();
      navToggle.focus();
    }
  });
}

// Project and experience dialogs: each opener's aria-controls names its <dialog>
document.querySelectorAll(".project-card-open, .experience-card-open").forEach((openButton) => {
  const dialogId = openButton.getAttribute("aria-controls");
  const dialog = dialogId ? document.getElementById(dialogId) : null;

  if (!(dialog instanceof HTMLDialogElement)) {
    return;
  }

  openButton.addEventListener("click", () => dialog.showModal());
  dialog.querySelector(".project-dialog-close")?.addEventListener("click", () => dialog.close());
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
  dialog.addEventListener("close", () => openButton.focus());
});

// Project filters: buttons are rendered by projects.html from each project's main_topic
const projectGrid = document.querySelector(".project-grid");
const projectFilters = document.querySelector(".project-filters");

if (projectGrid && projectFilters) {
  projectFilters.addEventListener("click", (event) => {
    const button = event.target.closest(".project-filter");
    if (!(button instanceof HTMLButtonElement)) {
      return;
    }

    const selectedTopic = button.dataset.projectFilter;
    projectFilters.querySelectorAll(".project-filter").forEach((filterButton) => {
      filterButton.setAttribute("aria-pressed", String(filterButton === button));
    });
    projectGrid.querySelectorAll(".project-card").forEach((card) => {
      card.hidden = selectedTopic !== "all" && card.dataset.projectMainTopic !== selectedTopic;
    });
  });
}
