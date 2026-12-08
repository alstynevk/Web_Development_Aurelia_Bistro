(() => {
  "use strict";

  const MENU_ITEMS = [
    {
      id: "st-1",
      name: "Charred Burrata & Heirloom Tomato",
      category: "starters",
      price: 480,
      desc: "Creamy Pugliese burrata, smoked cherry tomatoes, basil oil, and grilled sourdough.",
      tags: ["veg", "signature"]
    },
    {
      id: "st-2",
      name: "Garlic Butter Coastal Prawns",
      category: "starters",
      price: 620,
      desc: "Wild-caught prawns seared in cultured butter, Calabrian chili, and lemon zest.",
      tags: ["gf", "signature"]
    },
    {
      id: "st-3",
      name: "Wild Mushroom & Truffle Arancini",
      category: "starters",
      price: 420,
      desc: "Crisp risotto spheres filled with porcini ragu and aged parmesan fonduta.",
      tags: ["veg"]
    },
    {
      id: "mn-1",
      name: "Oak-Fired Herb Chicken",
      category: "mains",
      price: 760,
      desc: "Half free-range chicken marinated in rosemary and preserved lemon, served with charred baby potatoes.",
      tags: ["gf", "signature"]
    },
    {
      id: "mn-2",
      name: "Saffron Tagliatelle with Burrata",
      category: "mains",
      price: 680,
      desc: "House-rolled egg pasta tossed in roasted garlic veloute, toasted pine nuts, and sage.",
      tags: ["veg", "signature"]
    },
    {
      id: "mn-3",
      name: "Pan-Seared Sea Bass",
      category: "mains",
      price: 940,
      desc: "Crisp-skinned fillet over fennel puree, caper brown butter, and wilted greens.",
      tags: ["gf"]
    },
    {
      id: "mn-4",
      name: "Smoked Eggplant & Chickpea Flatbread",
      category: "mains",
      price: 540,
      desc: "Wood-fired dough topped with babaganoush, spiced chickpeas, pomegranate, and tahini drizzle.",
      tags: ["veg"]
    },
    {
      id: "ds-1",
      name: "Dark Chocolate & Hazelnut Tart",
      category: "desserts",
      price: 390,
      desc: "70% single-origin ganache in a cocoa sablé crust with roasted Piedmont hazelnuts.",
      tags: ["veg", "signature"]
    },
    {
      id: "ds-2",
      name: "Classic Mascarpone Tiramisu",
      category: "desserts",
      price: 360,
      desc: "Espresso-soaked savoiardi layered with whipped mascarpone and dark cocoa.",
      tags: ["veg"]
    },
    {
      id: "ds-3",
      name: "Poached Pear & Vanilla Panna Cotta",
      category: "desserts",
      price: 350,
      desc: "Silky Madagascar vanilla cream paired with spiced red-wine poached pear.",
      tags: ["veg", "gf"]
    },
    {
      id: "bv-1",
      name: "Rosemary Blood Orange Spritz",
      category: "beverages",
      price: 290,
      desc: "Fresh blood orange reduction, botanical tonic, and torched rosemary sprig.",
      tags: ["veg", "gf", "signature"]
    },
    {
      id: "bv-2",
      name: "Cold Brew Espresso Tonic",
      category: "beverages",
      price: 260,
      desc: "Single-estate Chikmagalur cold brew layered over chilled quinine tonic and orange peel.",
      tags: ["veg", "gf"]
    }
  ];

  const STORAGE_KEY = "aurelia_bistro_order_tray";

  const state = {
    category: "all",
    diet: "all",
    search: "",
    tray: loadTray(),
    lightboxIndex: 0
  };

  // DOM References
  const header = document.getElementById("site-header");
  const mainNav = document.getElementById("main-nav");
  const menuToggle = document.getElementById("menu-toggle");
  const menuGrid = document.getElementById("menu-grid");
  const categoryTabs = document.getElementById("category-tabs");
  const dietButtons = document.querySelectorAll(".chip-btn");
  const searchInput = document.getElementById("menu-search");

  const trayDrawer = document.getElementById("order-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const openTrayBtn = document.getElementById("open-tray-btn");
  const closeTrayBtn = document.getElementById("close-tray-btn");
  const trayItemsEl = document.getElementById("tray-items");
  const trayCountEl = document.getElementById("tray-count");
  const traySubtotalEl = document.getElementById("tray-subtotal");
  const trayTaxEl = document.getElementById("tray-tax");
  const trayTotalEl = document.getElementById("tray-total");
  const clearTrayBtn = document.getElementById("clear-tray-btn");
  const checkoutBtn = document.getElementById("checkout-btn");

  const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  const lightboxPrev = document.getElementById("lightbox-prev");
  const lightboxNext = document.getElementById("lightbox-next");

  const reservationForm = document.getElementById("reservation-form");
  const resDateInput = document.getElementById("res-date");
  const newsletterForm = document.getElementById("newsletter-form");
  const newsletterMsg = document.getElementById("newsletter-msg");

  const confirmModal = document.getElementById("confirm-modal");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalClose = document.getElementById("modal-close");
  const modalOk = document.getElementById("modal-ok");

  const toastEl = document.getElementById("toast");
  const backToTopBtn = document.getElementById("back-to-top");
  const yearEl = document.getElementById("year");

  let toastTimer = null;

  function formatINR(amount) {
    return `₹${amount.toLocaleString("en-IN")}`;
  }

  function loadTray() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  }

  function saveTray() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.tray));
    } catch {
      // Ignore storage quota errors
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2400);
  }

  function openModal(eyebrow, title, body) {
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.textContent = body;
    confirmModal.hidden = false;
    modalOk.focus();
  }

  function closeModal() {
    confirmModal.hidden = true;
  }

  // Render Menu
  function renderMenu() {
    const query = state.search.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchCat = state.category === "all" || item.category === state.category;
      const matchDiet = state.diet === "all" || item.tags.includes(state.diet);
      const matchSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.desc.toLowerCase().includes(query);
      return matchCat && matchDiet && matchSearch;
    });

    if (!filtered.length) {
      menuGrid.innerHTML = `<p class="empty-state">No dishes match your current filter. Try clearing the search or switching categories.</p>`;
      return;
    }

    const labelMap = {
      veg: "Vegetarian",
      gf: "Gluten-Free",
      signature: "Chef's Pick"
    };

    menuGrid.innerHTML = filtered
      .map(
        (item) => `
        <article class="dish-card">
          <div>
            <div class="dish-top">
              <h3 class="dish-name">${item.name}</h3>
              <span class="dish-price">${formatINR(item.price)}</span>
            </div>
            <p class="dish-desc">${item.desc}</p>
          </div>
          <div class="dish-footer">
            <div class="tag-list">
              ${item.tags.map((t) => `<span class="tag ${t}">${labelMap[t] || t}</span>`).join("")}
            </div>
            <button type="button" class="btn btn-primary add-btn" data-add="${item.id}">Add</button>
          </div>
        </article>
      `
      )
      .join("");
  }

  // Order Tray Logic
  function addToTray(id) {
    const dish = MENU_ITEMS.find((item) => item.id === id);
    if (!dish) return;
    const existing = state.tray.find((entry) => entry.id === id);
    if (existing) {
      existing.qty += 1;
    } else {
      state.tray.push({ id: dish.id, name: dish.name, price: dish.price, qty: 1 });
    }
    saveTray();
    renderTray();
    showToast(`Added "${dish.name}" to your order tray.`);
  }

  function updateQty(id, delta) {
    const entry = state.tray.find((item) => item.id === id);
    if (!entry) return;
    entry.qty += delta;
    if (entry.qty <= 0) {
      state.tray = state.tray.filter((item) => item.id !== id);
    }
    saveTray();
    renderTray();
  }

  function renderTray() {
    const totalCount = state.tray.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = state.tray.reduce((sum, item) => sum + item.price * item.qty, 0);
    const tax = Math.round(subtotal * 0.05);
    const total = subtotal + tax;

    trayCountEl.textContent = String(totalCount);
    traySubtotalEl.textContent = formatINR(subtotal);
    trayTaxEl.textContent = formatINR(tax);
    trayTotalEl.textContent = formatINR(total);
    checkoutBtn.disabled = state.tray.length === 0;

    if (!state.tray.length) {
      trayItemsEl.innerHTML = `<p class="empty-state">Your order tray is currently empty. Add dishes from the menu to begin a pickup order.</p>`;
      return;
    }

    trayItemsEl.innerHTML = state.tray
      .map(
        (item) => `
        <div class="tray-item">
          <div>
            <h4>${item.name}</h4>
            <small>${formatINR(item.price)} &times; ${item.qty} = ${formatINR(item.price * item.qty)}</small>
          </div>
          <div class="qty-controls">
            <button type="button" class="qty-btn" data-qty="${item.id}" data-delta="-1" aria-label="Decrease quantity">&minus;</button>
            <span>${item.qty}</span>
            <button type="button" class="qty-btn" data-qty="${item.id}" data-delta="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
      `
      )
      .join("");
  }

  function toggleDrawer(open) {
    trayDrawer.hidden = !open;
    drawerBackdrop.hidden = !open;
    openTrayBtn.setAttribute("aria-expanded", String(open));
    document.body.style.overflow = open ? "hidden" : "";
  }

  // Lightbox
  function openLightbox(index) {
    state.lightboxIndex = (index + galleryItems.length) % galleryItems.length;
    const figure = galleryItems[state.lightboxIndex];
    const img = figure.querySelector("img");
    const caption = figure.querySelector("figcaption");
    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = `${caption.textContent} (${state.lightboxIndex + 1} / ${galleryItems.length})`;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  // Reservation Validation
  function validateReservation() {
    const name = document.getElementById("res-name");
    const email = document.getElementById("res-email");
    const phone = document.getElementById("res-phone");
    const date = document.getElementById("res-date");

    const fields = [
      {
        el: name,
        err: document.getElementById("err-name"),
        valid: name.value.trim().length >= 2,
        msg: "Please enter your full name."
      },
      {
        el: email,
        err: document.getElementById("err-email"),
        valid: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()),
        msg: "Please enter a valid email address."
      },
      {
        el: phone,
        err: document.getElementById("err-phone"),
        valid: /^[+\d\s()-]{8,18}$/.test(phone.value.trim()),
        msg: "Please enter a valid phone number."
      },
      {
        el: date,
        err: document.getElementById("err-date"),
        valid: Boolean(date.value),
        msg: "Please select a dining date."
      }
    ];

    let ok = true;
    fields.forEach(({ el, err, valid, msg }) => {
      el.classList.toggle("invalid", !valid);
      err.textContent = valid ? "" : msg;
      if (!valid) ok = false;
    });
    return ok;
  }

  // Event Listeners
  categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".tab-btn");
    if (!btn) return;
    categoryTabs.querySelectorAll(".tab-btn").forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    state.category = btn.dataset.category;
    renderMenu();
  });

  dietButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      dietButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.diet = btn.dataset.diet;
      renderMenu();
    });
  });

  searchInput.addEventListener("input", (e) => {
    state.search = e.target.value;
    renderMenu();
  });

  menuGrid.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-add]");
    if (btn) addToTray(btn.dataset.add);
  });

  trayItemsEl.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-qty]");
    if (btn) updateQty(btn.dataset.qty, Number(btn.dataset.delta));
  });

  openTrayBtn.addEventListener("click", () => toggleDrawer(true));
  closeTrayBtn.addEventListener("click", () => toggleDrawer(false));
  drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

  clearTrayBtn.addEventListener("click", () => {
    state.tray = [];
    saveTray();
    renderTray();
    showToast("Order tray cleared.");
  });

  checkoutBtn.addEventListener("click", () => {
    if (!state.tray.length) return;
    const orderCode = `AB-${Math.floor(100000 + Math.random() * 900000)}`;
    const totalText = trayTotalEl.textContent;
    state.tray = [];
    saveTray();
    renderTray();
    toggleDrawer(false);
    openModal(
      "Pickup Order Received",
      `Order ${orderCode}`,
      `Thank you! Your takeaway order (${totalText}) is being prepared and will be ready for pickup in approximately 25 minutes.`
    );
  });

  galleryItems.forEach((item) => {
    const open = () => openLightbox(Number(item.dataset.index));
    item.addEventListener("click", open);
    item.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  lightboxClose.addEventListener("click", closeLightbox);
  lightboxPrev.addEventListener("click", () => openLightbox(state.lightboxIndex - 1));
  lightboxNext.addEventListener("click", () => openLightbox(state.lightboxIndex + 1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") openLightbox(state.lightboxIndex - 1);
      if (e.key === "ArrowRight") openLightbox(state.lightboxIndex + 1);
    } else if (e.key === "Escape") {
      if (!trayDrawer.hidden) toggleDrawer(false);
      if (!confirmModal.hidden) closeModal();
    }
  });

  reservationForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!validateReservation()) return;
    const name = document.getElementById("res-name").value.trim();
    const guests = document.getElementById("res-guests").value;
    const date = document.getElementById("res-date").value;
    const time = document.getElementById("res-time").selectedOptions[0].textContent;
    const ref = `RES-${Math.floor(1000 + Math.random() * 9000)}`;

    reservationForm.reset();
    setMinDate();
    openModal(
      "Reservation Confirmed",
      `See you soon, ${name}`,
      `Table for ${guests} guests booked on ${date} at ${time}. Reference ID: ${ref}.`
    );
  });

  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletter-email");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      newsletterMsg.textContent = "Please enter a valid email address.";
      return;
    }
    newsletterMsg.textContent = "Subscribed! Watch your inbox for our next seasonal menu.";
    input.value = "";
  });

  modalClose.addEventListener("click", closeModal);
  modalOk.addEventListener("click", closeModal);
  confirmModal.addEventListener("click", (e) => {
    if (e.target === confirmModal) closeModal();
  });

  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mainNav.addEventListener("click", (e) => {
    if (e.target.classList.contains("nav-link")) {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    }
  });

  // Scroll behavior
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("scrolled", y > 40);
    backToTopBtn.hidden = y < 480;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  backToTopBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Scroll Reveal Observer
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

  function setMinDate() {
    const today = new Date().toISOString().split("T")[0];
    resDateInput.min = today;
    resDateInput.value = today;
  }

  // Init
  yearEl.textContent = String(new Date().getFullYear());
  setMinDate();
  renderMenu();
  renderTray();
  onScroll();
})();
