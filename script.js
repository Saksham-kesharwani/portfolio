/* ==========================================================================
   Saksham Kesharwani — Portfolio Interactivity
   Zero dependencies · Accessible & lightweight
   ========================================================================== */

// Editable links — update ecommerceDemo once you paste your deployed URL
const PROFILE = {
  email: "saksham.kesharwani.bce24@itbhu.ac.in",
  github: "https://github.com/Saksham-kesharwani",
  ludoRepo: "https://github.com/Saksham-kesharwani/Project_ludo",
  ecommerceDemo: "https://sakshamfashion.netlify.app/",
};

// Case study modal content
const PROJECT_MODALS = {
  ecommerce: {
    eyebrow: "Architecture · Full-Stack MERN",
    title: "Full-Stack Clothing E-Commerce Platform",
    html: `
      <h4>System Overview</h4>
      <p>
        Built as a modular MERN application separating the React storefront from a structured
        Node.js/Express REST API backed by MongoDB. Every authenticated flow relies on stateless
        JWT verification via reusable middleware.
      </p>

      <h4>Core API Domains</h4>
      <div class="modal-code-box">POST   /api/auth/register      → create user &amp; issue JWT
POST   /api/auth/login         → verify credentials &amp; session
GET    /api/products           → catalog browsing &amp; filtering
GET    /api/products/:id       → detailed product view
GET    /api/cart               → protected user cart state
POST   /api/cart               → add / update cart items
POST   /api/orders             → place &amp; persist customer order</div>

      <h4>Engineering Highlights</h4>
      <ul>
        <li><strong>Modular Backend:</strong> Organized into controllers, route modules, and auth/error middleware for readability and maintainability.</li>
        <li><strong>Security &amp; Access Control:</strong> JWT-based authentication guards cart and order endpoints via protected routes.</li>
        <li><strong>Responsive Frontend:</strong> React interface supporting smooth product discovery, shopping cart updates, and checkout across desktop and mobile.</li>
      </ul>

      <div class="modal-actions">
        <a href="${PROFILE.ecommerceDemo || PROFILE.github}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
          ${PROFILE.ecommerceDemo ? "Open Live Demo ↗" : "View GitHub Profile ↗"}
        </a>
      </div>
    `,
  },

  ludo: {
    eyebrow: "Architecture · Real-Time Multiplayer",
    title: "Online + Offline Multiplayer Ludo Game",
    html: `
      <h4>System Overview</h4>
      <p>
        A real-time multiplayer Ludo game supporting synchronized online rooms via Socket.IO
        and offline local play. State integrity lives cleanly in backend room/player models,
        while the React + Framer Motion client focuses on responsive boards and fluid animations.
      </p>

      <h4>Verified Repository Structure</h4>
      <div class="modal-code-box">Project_ludo/
├── Backend/
│   ├── server.js               # Express 5 + Socket.IO server entry
│   ├── models/
│   │   ├── Room.js             # Room state, turns &amp; active players
│   │   └── Player.js           # Player metadata &amp; token positions
│   └── socket/
│       ├── roomManager.js      # Room lifecycle &amp; lookup
│       ├── socketHandler.js    # WebSocket event handlers
│       └── utils.js            # Dice, captures &amp; win condition logic
└── UI/
    └── src/
        ├── socket.js           # Socket.IO client setup
        ├── hooks/              # Board, Game &amp; Room state hooks
        └── components/         # Board, GameBoard, Dice, Token, HomeArea</div>

      <h4>Engineering Highlights</h4>
      <ul>
        <li><strong>Room-Based Sync:</strong> Broadcasts validated dice rolls, token moves, captures, and turn transitions to everyone inside the room in real time.</li>
        <li><strong>Complete Gameplay Engine:</strong> Handles safe zones, capture resets, bonus rolls, turn management, and win detection.</li>
        <li><strong>Fluid UX:</strong> Built with React 19, Vite, and Framer Motion for crisp desktop and mobile gameplay.</li>
      </ul>

      <div class="modal-actions">
        <a href="${PROFILE.ludoRepo}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
          View Source on GitHub ↗
        </a>
      </div>
    `,
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Dynamic copyright year
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Apply configured E-Commerce demo URL if provided
  const demoLink = document.getElementById("ecommerceDemoLink");
  if (demoLink && PROFILE.ecommerceDemo) {
    demoLink.href = PROFILE.ecommerceDemo;
    demoLink.querySelector("span").textContent = "Live Demo ↗";
  }

  // 1. Sticky header border
  const header = document.getElementById("siteHeader");
  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // 2. Theme toggle
  const themeToggle = document.getElementById("themeToggle");
  themeToggle?.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("sk-theme", next);
    } catch (e) {}
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", next === "dark" ? "#0b0d10" : "#f7f8fa");
    }
  });

  // 3. Mobile navigation drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  const closeMenu = () => {
    if (!menuToggle || !mobileMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    mobileMenu.hidden = true;
  };
  menuToggle?.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    if (mobileMenu) mobileMenu.hidden = expanded;
  });
  mobileMenu?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // 4. Interactive Hero Terminal tabs
  const tabs = document.querySelectorAll(".terminal-tab");
  const panels = document.querySelectorAll(".terminal-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.tab;
      tabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      panels.forEach((panel) => {
        const isTarget = panel.id === `panel-${target}`;
        panel.hidden = !isTarget;
        panel.classList.toggle("is-active", isTarget);
      });
    });
  });

  // 5. Project Filter Tabs
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });
      projectCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.hidden = !match;
      });
    });
  });

  // 6. Accessible Architecture Modal
  const modal = document.getElementById("projectModal");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalClose = document.getElementById("modalClose");
  let lastFocused = null;

  const openModal = (key) => {
    const data = PROJECT_MODALS[key];
    if (!data || !modal) return;
    lastFocused = document.activeElement;
    modalEyebrow.textContent = data.eyebrow;
    modalTitle.textContent = data.title;
    modalBody.innerHTML = data.html;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose?.focus();
  };

  const closeModal = () => {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused instanceof HTMLElement) lastFocused.focus();
  };

  document.querySelectorAll("[data-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.modal));
  });
  modalClose?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      closeMenu();
    }
  });

  // 7. Copy Email with Toast feedback
  const toast = document.getElementById("toast");
  let toastTimer = null;
  const showToast = (msg) => {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      showToast(`Copied: ${PROFILE.email}`);
    } catch (err) {
      // Fallback for older browsers / file:// origins
      const input = document.createElement("input");
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      try {
        document.execCommand("copy");
        showToast(`Copied: ${PROFILE.email}`);
      } catch (e) {
        showToast(PROFILE.email);
      }
      document.body.removeChild(input);
    }
  };

  document.querySelectorAll("[data-copy-email]").forEach((btn) => {
    btn.addEventListener("click", copyEmail);
  });

  // 8. Scroll reveal observer
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );
    reveals.forEach((el) => observer.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 9. Active nav section highlighting
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link");
  if ("IntersectionObserver" in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // 10. Subtle pointer glow on non-touch devices
  const glow = document.getElementById("cursorGlow");
  if (glow && window.matchMedia("(pointer: fine)").matches) {
    window.addEventListener(
      "pointermove",
      (e) => {
        glow.style.setProperty("--mx", `${e.clientX}px`);
        glow.style.setProperty("--my", `${e.clientY}px`);
      },
      { passive: true }
    );
  }
});
