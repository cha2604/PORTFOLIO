
document.documentElement.classList.add("js");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");
const backToTop = document.getElementById("backToTop");
const currentYear = document.getElementById("currentYear");

/* AUTOMATIC COPYRIGHT YEAR */

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}


/* MOBILE NAVIGATION */

if (menuToggle && navLinks) {

  menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));

    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

  });


  navItems.forEach((link) => {

    link.addEventListener("click", () => {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    });

  });


  document.addEventListener("click", (event) => {

    if (
      !navLinks.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {

      navLinks.classList.remove("open");

      menuToggle.setAttribute("aria-expanded", "false");

      menuToggle.setAttribute("aria-label", "Open navigation");

    }

  });

}


/* SCROLL REVEAL ANIMATIONS */

const revealElements = document.querySelectorAll("[data-reveal]");

if ("IntersectionObserver" in window) {

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("visible");

          observer.unobserve(entry.target);

        }

      });

    },
    {
      threshold: 0.12
    }
  );


  revealElements.forEach((element) => {

    element.classList.add("reveal");

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach((element) => {

    element.classList.add("visible");

  });

}


/* BACK TO TOP AND ACTIVE NAVIGATION */

function updateScrollElements() {

  const scrollPosition = window.scrollY;


  if (backToTop) {

    backToTop.classList.toggle(
      "show",
      scrollPosition > 400
    );

  }


  const sections = document.querySelectorAll("main section[id]");

  let currentSection = "home";


  sections.forEach((section) => {

    const sectionTop = section.offsetTop - 150;

    const sectionBottom = sectionTop + section.offsetHeight;


    if (
      scrollPosition >= sectionTop &&
      scrollPosition < sectionBottom
    ) {

      currentSection = section.id;

    }

  });


  navItems.forEach((link) => {

    link.classList.toggle(
      "active",
      link.getAttribute("href") === `#${currentSection}`
    );

  });

}


window.addEventListener("scroll", updateScrollElements, {
  passive: true
});


updateScrollElements();
