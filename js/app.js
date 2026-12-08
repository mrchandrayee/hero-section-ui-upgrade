(() => {
  const premium = document.getElementById("premium");
  const camera = premium.querySelector(".camera-image");
  const toast = document.getElementById("toast");
  let toastTimer;

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2300);
  }

  premium.addEventListener("pointermove", event => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = premium.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    camera.style.transform = `translate3d(${x * 13}px, ${y * 9}px, 0) scale(1.05)`;
  });
  premium.addEventListener("pointerleave", () => {
    camera.style.transform = "translate3d(0,0,0) scale(1.02)";
  });

  document.querySelectorAll("[data-scene]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-scene]").forEach(item => item.classList.toggle("active", item === button));
      const scenes = [
        "center 53%/cover no-repeat",
        "center 44%/cover no-repeat",
        "center 66%/cover no-repeat"
      ];
      camera.style.backgroundPosition = ["center 53%","center 44%","center 66%"][Number(button.dataset.scene)];
      showToast(`Photography scene ${Number(button.dataset.scene) + 1} selected.`);
    });
  });

  document.querySelector("[data-reel]").addEventListener("click", () => {
    showToast("Photography reel preview selected.");
  });

  document.querySelector(".search-button").addEventListener("click", () => {
    showToast("Search preview — connect your search page here.");
  });

  document.querySelectorAll(".premium-mobile-toggle,.mobile-nav-toggle").forEach(button => {
    button.addEventListener("click", () => {
      const isOpen = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!isOpen));
      const nav = button.closest("nav");
      const links = nav.querySelector(".basic-links,.premium-links");
      links.style.display = isOpen ? "" : "flex";
      if (!isOpen) {
        links.style.flexDirection = "column";
        links.style.position = "absolute";
        links.style.top = "100%";
        links.style.right = "8px";
        links.style.height = "auto";
        links.style.padding = "8px";
        links.style.background = nav.classList.contains("premium-nav") ? "#0b1518" : "#fff";
        links.style.zIndex = "20";
        links.style.boxShadow = "0 8px 20px #0003";
      } else {
        links.removeAttribute("style");
      }
    });
  });
})();
