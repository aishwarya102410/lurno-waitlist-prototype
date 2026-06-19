const pages = Array.from(document.querySelectorAll(".page"));
const navToggle = document.querySelector(".nav-toggle");
const thankYouCopy = document.querySelector("#thank-you-copy");

function showPage(route) {
  const pageName = ["student", "tutor", "thanks"].includes(route) ? route : "home";

  pages.forEach((page) => {
    page.classList.toggle("active", page.dataset.page === pageName);
  });

  document.body.classList.remove("menu-open");
  navToggle.setAttribute("aria-expanded", "false");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function routeFromHash() {
  return window.location.hash.replace("#", "") || "home";
}

document.querySelectorAll("[data-link]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const route = link.getAttribute("href").replace("#", "");
    if (["home", "student", "tutor", "thanks"].includes(route)) {
      event.preventDefault();
      history.pushState(null, "", `#${route}`);
      showPage(route);
    }
  });
});

document.querySelectorAll("[data-home-anchor]").forEach((link) => {
  link.addEventListener("click", (event) => {
    const target = link.getAttribute("href");
    if (!document.querySelector('[data-page="home"]').classList.contains("active")) {
      event.preventDefault();
      history.pushState(null, "", "#home");
      showPage("home");
      setTimeout(() => document.querySelector(target)?.scrollIntoView({ behavior: "smooth" }), 80);
    }
    document.body.classList.remove("menu-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

navToggle.addEventListener("click", () => {
  const expanded = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", String(!expanded));
  document.body.classList.toggle("menu-open", !expanded);
});

document.querySelectorAll(".waitlist-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const type = form.dataset.form;
    const success = form.querySelector(".success-message");
    const name = new FormData(form).get("name") || "there";

    success.classList.add("show");
    form.querySelector("button").textContent = "Submitted";
    form.querySelector("button").disabled = true;

    thankYouCopy.textContent =
      type === "student"
        ? `Thanks, ${name}. Your student waitlist registration is confirmed for Lurno's peer-to-peer learning preview.`
        : `Thanks, ${name}. Your tutor waitlist registration is confirmed. We will collect verification details closer to launch.`;

    setTimeout(() => {
      history.pushState(null, "", "#thanks");
      showPage("thanks");
      form.reset();
      form.querySelector("button").disabled = false;
      form.querySelector("button").textContent = type === "student" ? "Join Student Waitlist" : "Become a Tutor";
      success.classList.remove("show");
    }, 900);
  });
});

window.addEventListener("popstate", () => showPage(routeFromHash()));
showPage(routeFromHash());
