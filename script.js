
/* ==========================================
   ASLINDA PORTFOLIO
   PASTEL CYBER INTERACTIONS
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // MOBILE NAVIGATION
  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", () => {
      navLinks.classList.toggle("open");

      menuButton.textContent =
        navLinks.classList.contains("open") ? "✕" : "☰";
    });

    navLinks.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuButton.textContent = "☰";
      });
    });
  }


  // SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(
    ".section, .career-card, .interest-card, .future-card, .project-card, .timeline article, .security-item, .evidence-gallery figure, .experience-card"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.08
    });

    revealElements.forEach(element => {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }


  // SCROLL PROGRESS BAR
  const progress = document.createElement("div");
  progress.className = "scroll-progress";
  document.body.appendChild(progress);

  function updateProgress() {
    const scrollable =
      document.documentElement.scrollHeight - window.innerHeight;

    const percentage = scrollable > 0
      ? (window.scrollY / scrollable) * 100
      : 0;

    progress.style.width = percentage + "%";
  }

  window.addEventListener("scroll", updateProgress);
  updateProgress();


  // ACTIVE NAVIGATION
  const sections = document.querySelectorAll("main section[id]");
  const links = document.querySelectorAll(".nav-links a");

  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          links.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    }, {
      rootMargin: "-25% 0px -65% 0px"
    });

    sections.forEach(section => {
      navObserver.observe(section);
    });
  }


  // CURSOR SPARKLES
  let sparkleCounter = 0;

  document.addEventListener("pointermove", event => {
    if (event.pointerType !== "mouse") return;

    sparkleCounter++;

    if (sparkleCounter % 12 !== 0) return;

    const sparkle = document.createElement("span");

    sparkle.className = "cursor-sparkle";
    sparkle.textContent = "✦";

    sparkle.style.left = event.clientX + "px";
    sparkle.style.top = event.clientY + "px";

    document.body.appendChild(sparkle);

    window.setTimeout(() => {
      sparkle.remove();
    }, 800);
  });


  // IMAGE FALLBACK
  document.querySelectorAll("img").forEach(img => {
    img.addEventListener("error", () => {
      console.warn("Image not found:", img.getAttribute("src"));
      img.classList.add("image-error");
      img.style.background = "#eee5ff";
    });
  });


  // CURRENT YEAR
  const year = document.querySelector(".footer-bottom span");

  if (year) {
    year.textContent =
      "© " + new Date().getFullYear() +
      " NUR ASLINDA BINTI ARMINORDIN";
  }


  console.log(
    "✨ Aslinda's Pastel Cyber Portfolio is ready!"
  );

});
