// Light/dark toggle. The inline script in the layout's <head> applies a saved choice before paint;
// with no saved choice the CSS follows the OS setting.
const themeToggle = document.querySelector(".theme-toggle");

if (themeToggle) {
  const root = document.documentElement;
  const prefersLight = window.matchMedia("(prefers-color-scheme: light)");
  const currentTheme = () => root.dataset.theme || (prefersLight.matches ? "light" : "dark");
  const updateLabel = () => {
    const label = `Switch to ${currentTheme() === "dark" ? "light" : "dark"} theme`;
    themeToggle.setAttribute("aria-label", label);
    themeToggle.title = label;
  };

  themeToggle.hidden = false;
  updateLabel();
  themeToggle.addEventListener("click", () => {
    const nextTheme = currentTheme() === "dark" ? "light" : "dark";
    root.dataset.theme = nextTheme;
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (error) {
      // Storage blocked: the theme still switches for this page view.
    }
    updateLabel();
  });
  prefersLight.addEventListener("change", updateLabel);
}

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

// Project and experience dialogs, plus the photo lightbox.
// Dialogs with data-slug are deep-linkable: opening one adds #<slug> to the URL as a history
// entry, so the browser's back button closes it, and a link to page#<slug> opens it on load.
const dialogs = document.querySelectorAll("dialog.project-dialog, dialog.lightbox");
const linkedDialogs = [...document.querySelectorAll("dialog[data-slug]")];
const lightbox = document.querySelector("dialog.lightbox");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const returnFocusTo = new WeakMap();
const currentSlug = () => decodeURIComponent(window.location.hash.slice(1));
const findDialog = (slug) => linkedDialogs.find((dialog) => dialog.dataset.slug === slug) || null;
const isPlainClick = (event) =>
  event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;

const openDialog = (dialog, opener) => {
  if (dialog.open) {
    return;
  }
  if (opener) {
    returnFocusTo.set(dialog, opener);
  }
  dialog.showModal();
  const { slug } = dialog.dataset;
  if (slug && currentSlug() !== slug) {
    history.pushState({ dialog: slug }, "", `#${slug}`);
  }
};

// Play the exit animation (.is-closing), then close. Every way of closing goes through here.
const closeDialog = (dialog) => {
  if (!dialog.open || dialog.classList.contains("is-closing")) {
    return;
  }
  if (reduceMotion.matches) {
    dialog.close();
    return;
  }
  let finished = false;
  const finish = () => {
    if (finished) {
      return;
    }
    finished = true;
    dialog.removeEventListener("animationend", onAnimationEnd);
    dialog.classList.remove("is-closing");
    dialog.close();
  };
  const onAnimationEnd = (event) => {
    if (event.target === dialog && !event.pseudoElement) {
      finish();
    }
  };
  dialog.addEventListener("animationend", onAnimationEnd);
  dialog.classList.add("is-closing");
  window.setTimeout(finish, 400); // in case animationend never fires
};

dialogs.forEach((dialog) => {
  dialog.querySelector(".project-dialog-close, .lightbox-close")?.addEventListener("click", () => closeDialog(dialog));
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeDialog(dialog);
    }
  });
  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    closeDialog(dialog);
  });
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      closeDialog(dialog);
    }
  });
  dialog.addEventListener("close", () => {
    const { slug } = dialog.dataset;
    if (slug && currentSlug() === slug) {
      if (history.state?.dialog === slug) {
        // We added this entry when opening: step back so Back doesn't reopen the dialog.
        history.back();
      } else {
        // Arrived through a link with #slug: just drop the hash.
        history.replaceState(history.state, "", window.location.pathname + window.location.search);
      }
    }
    returnFocusTo.get(dialog)?.focus();
  });
});

// Photos inside a dialog open full screen. Each is wrapped in a link to the image file,
// so keyboard users can open it too, and Ctrl/Cmd-click still opens it in a new tab.
const openLightbox = (link) => {
  const image = link.querySelector("img");
  const lightboxImage = lightbox.querySelector("img");
  const lightboxCaption = lightbox.querySelector("figcaption");
  const caption = link.closest("figure")?.querySelector("figcaption")?.textContent.trim() || "";
  lightboxImage.src = image.currentSrc || image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = caption;
  lightboxCaption.hidden = !caption;
  openDialog(lightbox, link);
};

if (lightbox) {
  // Any click on the expanded photo closes it
  lightbox.querySelector(".lightbox-figure").addEventListener("click", () => closeDialog(lightbox));
}

// Openers: links with data-open-dialog="<slug>" open that dialog in place when it is on this
// page. A new-tab click, or a page without the dialog, follows the link to page#<slug>.
document.addEventListener("click", (event) => {
  if (!isPlainClick(event)) {
    return;
  }
  const photoLink = event.target.closest(".project-dialog-body a[href]");
  if (lightbox && photoLink?.querySelector("img") && !photoLink.textContent.trim()) {
    event.preventDefault();
    openLightbox(photoLink);
    return;
  }
  const opener = event.target.closest("[data-open-dialog]");
  const dialog = opener ? findDialog(opener.dataset.openDialog) : null;
  if (dialog) {
    event.preventDefault();
    openDialog(dialog, opener);
  }
});

// Keep dialogs in step with the URL: on load, and on Back/Forward.
const syncDialogsWithUrl = () => {
  const slug = currentSlug();
  linkedDialogs.forEach((dialog) => {
    if (dialog.dataset.slug === slug && !dialog.open) {
      dialog.showModal();
    } else if (dialog.dataset.slug !== slug && dialog.open) {
      if (lightbox?.open) {
        lightbox.close();
      }
      closeDialog(dialog);
    }
  });
};

syncDialogsWithUrl();
window.addEventListener("popstate", syncDialogsWithUrl);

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

// Project sort: re-orders the cards in place. projects.html renders them in the default order
// from _config.yml (project_sort) with that option selected; the dropdown stays hidden
// without JavaScript. Each card carries data-start (YYYY-MM), data-relevance (1-5) and
// data-number (its number by date, used to break ties).
const projectSort = document.querySelector(".project-sort");

if (projectGrid && projectSort) {
  const cardInfo = (card) => ({
    start: card.dataset.start || "",
    relevance: Number(card.dataset.relevance) || 3,
    number: Number(card.dataset.number) || 0,
  });
  const newestFirst = (a, b) => b.start.localeCompare(a.start) || b.number - a.number;
  const comparators = {
    newest: newestFirst,
    oldest: (a, b) => -newestFirst(a, b),
    relevance: (a, b) => b.relevance - a.relevance || newestFirst(a, b),
  };

  const sortSelect = projectSort.querySelector("select");
  const applySort = () => {
    const compare = comparators[sortSelect.value];
    if (compare) {
      [...projectGrid.querySelectorAll(".project-card")]
        .sort((a, b) => compare(cardInfo(a), cardInfo(b)))
        .forEach((card) => projectGrid.append(card));
    }
  };

  projectSort.hidden = false;
  sortSelect.addEventListener("change", applySort);
  applySort(); // the browser may restore a previous choice when you navigate back
}

// Contact form: send to Web3Forms in the background and report the result in place,
// so the visitor stays on the page. Without this script the form posts normally.
const contactForm = document.querySelector(".contact-form");
if (contactForm) {
  const status = contactForm.querySelector(".contact-form-status");
  const submitButton = contactForm.querySelector('button[type="submit"]');
  const showStatus = (text, state) => {
    status.textContent = text;
    status.classList.toggle("is-sent", state === "sent");
    status.classList.toggle("is-error", state === "error");
  };

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitButton.disabled = true;
    showStatus("Sending…");
    try {
      const response = await fetch(contactForm.action, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(contactForm),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.success) {
        contactForm.reset();
        showStatus("Sent. Thanks, I'll get back to you soon.", "sent");
      } else {
        showStatus(result.message || "That didn't go through. Please try again, or reach me on LinkedIn.", "error");
      }
    } catch {
      showStatus("That didn't go through. Please check your connection, or reach me on LinkedIn.", "error");
    } finally {
      submitButton.disabled = false;
    }
  });
}
