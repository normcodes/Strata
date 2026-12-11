(() => {
  const navigation = document.querySelector("#primary-navigation");
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  if (!navigation || !mobileToggle) return;

  const mobileViewport = window.matchMedia("(max-width: 980px)");
  const dropdownItems = [...navigation.querySelectorAll(".nav-item--dropdown")];

  const setDropdownOpen = (item, open) => {
    item.classList.toggle("is-open", open);
    const trigger = item.querySelector(".nav-trigger");
    if (trigger) trigger.setAttribute("aria-expanded", String(open));
  };

  const closeDropdowns = (except = null) => {
    dropdownItems.forEach((item) => {
      if (item !== except) setDropdownOpen(item, false);
    });
  };

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");

    item.addEventListener("mouseenter", () => {
      if (!mobileViewport.matches) {
        closeDropdowns(item);
        setDropdownOpen(item, true);
      }
    });

    item.addEventListener("mouseleave", () => {
      if (!mobileViewport.matches && !item.contains(document.activeElement)) {
        setDropdownOpen(item, false);
      }
    });

    item.addEventListener("focusin", () => {
      closeDropdowns(item);
      setDropdownOpen(item, true);
    });

    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) setDropdownOpen(item, false);
    });

    trigger.addEventListener("click", () => {
      if (mobileViewport.matches) {
        const shouldOpen = !item.classList.contains("is-open");
        closeDropdowns(item);
        setDropdownOpen(item, shouldOpen);
      } else {
        setDropdownOpen(item, true);
      }
    });
  });

  mobileToggle.addEventListener("click", () => {
    const isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
    mobileToggle.setAttribute("aria-expanded", String(!isOpen));
    mobileToggle.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
    if (isOpen) closeDropdowns();
  });

  navigation.addEventListener("click", (event) => {
    if (event.target.closest("a") && mobileViewport.matches) {
      navigation.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileToggle.setAttribute("aria-label", "Open navigation");
      closeDropdowns();
    }
  });

  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".site-header")) {
      closeDropdowns();
      if (mobileViewport.matches) {
        navigation.classList.remove("is-open");
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileToggle.setAttribute("aria-label", "Open navigation");
      }
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openItem = dropdownItems.find((item) => item.classList.contains("is-open"));
    if (openItem) {
      setDropdownOpen(openItem, false);
      openItem.querySelector(".nav-trigger").focus();
    }
    if (mobileViewport.matches && navigation.classList.contains("is-open")) {
      navigation.classList.remove("is-open");
      mobileToggle.setAttribute("aria-expanded", "false");
      mobileToggle.setAttribute("aria-label", "Open navigation");
      mobileToggle.focus();
    }
  });

  mobileViewport.addEventListener("change", () => {
    closeDropdowns();
    navigation.classList.remove("is-open");
    mobileToggle.setAttribute("aria-expanded", "false");
    mobileToggle.setAttribute("aria-label", "Open navigation");
  });
})();
