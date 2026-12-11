(() => {
  const navigation = document.querySelector("#primary-navigation");
  if (!navigation) return;

  const touchLayout = window.matchMedia("(max-width: 980px)");
  const dropdownItems = [...navigation.querySelectorAll(".nav-item--dropdown")];
  let pointerInput = false;

  const setDropdownOpen = (item, open) => {
    item.classList.toggle("is-open", open);
    item.querySelector(".nav-trigger")?.setAttribute("aria-expanded", String(open));
  };

  const closeDropdowns = (except = null) => {
    dropdownItems.forEach((item) => {
      if (item !== except) setDropdownOpen(item, false);
    });
  };

  document.addEventListener("pointerdown", () => { pointerInput = true; });
  document.addEventListener("keydown", () => { pointerInput = false; });

  dropdownItems.forEach((item) => {
    const trigger = item.querySelector(".nav-trigger");

    item.addEventListener("mouseenter", () => {
      if (!touchLayout.matches) {
        closeDropdowns(item);
        setDropdownOpen(item, true);
      }
    });

    item.addEventListener("mouseleave", () => {
      if (!touchLayout.matches && !item.contains(document.activeElement)) {
        setDropdownOpen(item, false);
      }
    });

    item.addEventListener("focusin", () => {
      if (!touchLayout.matches || !pointerInput) {
        closeDropdowns(item);
        setDropdownOpen(item, true);
      }
    });

    item.addEventListener("focusout", (event) => {
      if (!item.contains(event.relatedTarget)) setDropdownOpen(item, false);
    });

    trigger.addEventListener("click", () => {
      if (!touchLayout.matches) return;
      if (pointerInput) {
        const shouldOpen = !item.classList.contains("is-open");
        closeDropdowns(item);
        setDropdownOpen(item, shouldOpen);
      } else {
        closeDropdowns(item);
        setDropdownOpen(item, true);
      }
    });
  });

  document.addEventListener("pointerdown", (event) => {
    if (!event.target.closest(".site-header")) closeDropdowns();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    const openItem = dropdownItems.find((item) => item.classList.contains("is-open"));
    if (openItem) {
      setDropdownOpen(openItem, false);
      openItem.querySelector(".nav-trigger").focus();
    }
  });
})();
