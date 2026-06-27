(function () {
  const hamburger = document.getElementById("hamburgerBtn");
  const navRight = document.getElementById("navRight");
  const body = document.body;
  const dropdownToggle = document.getElementById("dropdownBtn");
  const dropdownMenu = document.getElementById("dropdownMenu");
  const dropdownLinks = document.querySelectorAll(".dropdown-link");
  const ctaNavBtn = document.getElementById("ctaNavBtn");
  const logo = document.getElementById("logoLink");

  // Mobile menu functions
  function closeMobileMenu() {
    if (navRight && navRight.classList.contains("active")) {
      navRight.classList.remove("active");
      if (hamburger) hamburger.classList.remove("active");
      if (hamburger) hamburger.setAttribute("aria-expanded", "false");
      body.classList.remove("menu-open");
    }
  }

  function openMobileMenu() {
    if (navRight && !navRight.classList.contains("active")) {
      navRight.classList.add("active");
      if (hamburger) hamburger.classList.add("active");
      if (hamburger) hamburger.setAttribute("aria-expanded", "true");
      body.classList.add("menu-open");
    }
  }

  function toggleMobileMenu() {
    if (navRight && navRight.classList.contains("active")) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  // Hamburger click
  if (hamburger) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  // Close menu when clicking outside of navbar on mobile
  document.addEventListener("click", (event) => {
    const navbarElem = document.querySelector(".navbar");
    const isHamburger = hamburger && hamburger.contains(event.target);
    if (
      navRight &&
      navRight.classList.contains("active") &&
      navbarElem &&
      !navbarElem.contains(event.target) &&
      !isHamburger
    ) {
      closeMobileMenu();
    }
  });

  // CTA button action
  function handleCTAClick() {
    alert("🚀 Get Started clicked! This is your call-to-action.");
    if (window.innerWidth <= 768) closeMobileMenu();
    if (ctaNavBtn) {
      ctaNavBtn.style.transform = "scale(0.97)";
      setTimeout(() => {
        if (ctaNavBtn) ctaNavBtn.style.transform = "";
      }, 150);
    }
  }

  if (ctaNavBtn) {
    ctaNavBtn.addEventListener("click", handleCTAClick);
  }

  // Logo click
  if (logo) {
    logo.addEventListener("click", (e) => {
      e.preventDefault();
      alert("🏠 Navigated to Home (demo)");
      if (window.innerWidth <= 768) closeMobileMenu();
      if (dropdownMenu && dropdownMenu.classList.contains("show")) {
        dropdownMenu.classList.remove("show");
        if (dropdownToggle)
          dropdownToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

 
  // Close menu on resize
  window.addEventListener("resize", () => {
    if (
      window.innerWidth > 768 &&
      navRight &&
      navRight.classList.contains("active")
    ) {
      closeMobileMenu();
    }
    if (
      window.innerWidth > 768 &&
      dropdownMenu &&
      dropdownMenu.classList.contains("show")
    ) {
      dropdownMenu.classList.remove("show");
      if (dropdownToggle) dropdownToggle.setAttribute("aria-expanded", "false");
    }
  });
})();
