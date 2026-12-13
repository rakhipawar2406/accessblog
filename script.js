/* ==========================================================================
   AccessBlog Interactive Script (Vanilla JS)
   Features:
   1. Dark/Light Theme Toggle with persistent storage & live announcement
   2. Responsive Mobile Navigation with Escape dismissal & aria-current tracking
   3. Live Article Search & Accessible Category Filtering
   4. Accessible Newsletter Form Validation & Error Association
   5. Keyboard-Accessible Article Reader Dialog with focus restoration
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     Article Knowledge Base (used by the accessible Article Reader Modal)
     ------------------------------------------------------------------------ */
  var ARTICLES = {
    "semantic-landmarks": {
      title: "Semantic Landmarks: The Backbone of Screen Reader Navigation",
      category: "Semantic HTML",
      date: "8 Dec 2026",
      readTime: "6 min read",
      image: "assets/article-semantics.svg",
      imageAlt: "Diagram illustrating semantic HTML5 landmarks including header, nav, main, article, aside, and footer.",
      body:
        "<p>Screen reader users rarely read a web page linearly from top to bottom. Instead, assistive technologies like NVDA, JAWS, and VoiceOver expose a <strong>Landmarks Rotor</strong> and a <strong>Headings Outline</strong> so people can jump straight to navigation, main content, or complementary sidebars.</p>" +
        "<h3>Why Native Landmarks Beat Generic Containers</h3>" +
        "<p>Wrapping an entire layout in nested <code>&lt;div&gt;</code> elements gives assistive technology zero structural cues. Using native HTML5 elements communicates role and intent automatically without needing extra ARIA attributes:</p>" +
        "<ul>" +
        "<li><code>&lt;header&gt;</code> for site banner and masthead controls.</li>" +
        "<li><code>&lt;nav aria-label=\"Primary navigation\"&gt;</code> when multiple navigation regions exist.</li>" +
        "<li><code>&lt;main id=\"main-content\"&gt;</code> for the primary content target of your Skip link.</li>" +
        "<li><code>&lt;article&gt;</code> for self-contained blog posts and <code>&lt;aside&gt;</code> for complementary reference panels.</li>" +
        "</ul>" +
        "<h3>Maintain a Strict Heading Hierarchy</h3>" +
        "<p>Keep one clear <code>&lt;h1&gt;</code> describing the page purpose, divide major bands with <code>&lt;h2&gt;</code>, and place card or subsection titles in <code>&lt;h3&gt;</code>. Never choose heading levels for font size—use CSS classes for visual scale instead.</p>" +
        "<pre><code>&lt;a class=\"skip-link\" href=\"#main-content\"&gt;Skip to main content&lt;/a&gt;\n&lt;main id=\"main-content\" tabindex=\"-1\"&gt;\n  &lt;h1&gt;Designing the Web for Every Human&lt;/h1&gt;\n&lt;/main&gt;</code></pre>"
    },
    "keyboard-navigation": {
      title: "Keyboard-Only Navigation: Designing Without a Mouse",
      category: "Keyboard & Focus",
      date: "4 Dec 2026",
      readTime: "5 min read",
      image: "assets/article-keyboard.svg",
      imageAlt: "Illustration of Tab, Enter, Esc, and Space keyboard keys with a dashed focus indicator.",
      body:
        "<p>Many users rely entirely on a keyboard, switch device, or voice control—including people with motor disabilities, blind screen-reader users, and power users navigating rapidly.</p>" +
        "<h3>Use the Right Element for the Job</h3>" +
        "<p>Native <code>&lt;a href&gt;</code> elements navigate and activate with <code>Enter</code>, while native <code>&lt;button type=\"button\"&gt;</code> elements perform in-page actions and activate with both <code>Enter</code> and <code>Space</code>. Turning a <code>&lt;div&gt;</code> into a clickable control breaks keyboard parity unless extensive tabindex and keydown handlers are added.</p>" +
        "<h3>Visible Focus &amp; Zero Keyboard Traps</h3>" +
        "<ul>" +
        "<li><strong>Never remove focus outlines</strong> without providing a high-contrast alternative (at least 3:1 contrast against adjacent pixels).</li>" +
        "<li><strong>Provide a Skip link</strong> at the very top of the DOM so keyboard users can bypass repeated header links.</li>" +
        "<li><strong>Support Escape</strong> to close menus and dialogs, always returning focus to the element that opened them.</li>" +
        "</ul>"
    },
    "colour-contrast": {
      title: "WCAG 2.2 Colour Contrast: Beyond Black and White",
      category: "Colour & Contrast",
      date: "29 Nov 2026",
      readTime: "7 min read",
      image: "assets/article-contrast.svg",
      imageAlt: "Side-by-side comparison of light and dark colour palettes passing WCAG 2.2 AA and AAA contrast ratios.",
      body:
        "<p>Accessible colour design does not mean sterile black-on-white pages. By choosing intentional foreground and surface pairs, editorial publications can feel warm, expressive, and effortlessly readable for people with low vision or colour-vision deficiency.</p>" +
        "<h3>WCAG 2.2 Level AA Thresholds</h3>" +
        "<ul>" +
        "<li><strong>4.5:1 minimum</strong> for normal body text, labels, hints, and error text.</li>" +
        "<li><strong>3.0:1 minimum</strong> for large text (18pt / 24px regular, or 14pt / 18.67px bold) and meaningful UI components such as input borders, button outlines, and focus rings.</li>" +
        "</ul>" +
        "<h3>Never Rely on Colour Alone</h3>" +
        "<p>Active category filters on AccessBlog combine a filled background with a checkmark icon and bold label; active navigation links pair colour with a bottom border; and form validation errors pair high-contrast borders with explicit error text and icons.</p>"
    },
    "aria-live-regions": {
      title: "ARIA Live Regions & Dynamic Announcements Done Right",
      category: "ARIA & Screen Readers",
      date: "22 Nov 2026",
      readTime: "6 min read",
      image: "assets/article-screenreaders.svg",
      imageAlt: "Illustration of a screen reader audio icon broadcasting an aria-live polite search status announcement.",
      body:
        "<p>The first rule of ARIA is simple: if a native HTML element already provides the semantics and keyboard behaviour you need, use native HTML. When content updates dynamically—like search result counts or form confirmations—ARIA bridges the gap.</p>" +
        "<h3>Choosing the Right ARIA Attributes</h3>" +
        "<ul>" +
        "<li><code>aria-live=\"polite\"</code> announces updated search counts or theme switches without interrupting what the user is currently reading.</li>" +
        "<li><code>aria-expanded</code> on mobile menu toggles tells assistive technology whether the navigation drawer is currently open or collapsed.</li>" +
        "<li><code>aria-pressed</code> turns standard buttons into clear toggle controls for dark mode and category filters.</li>" +
        "<li><code>aria-current=\"page\"</code> identifies the active destination inside navigation menus.</li>" +
        "</ul>"
    },
    "accessible-forms": {
      title: "Accessible Forms: Labels, Errors, and Validation Feedback",
      category: "Accessible Forms",
      date: "15 Nov 2026",
      readTime: "5 min read",
      image: "assets/article-forms.svg",
      imageAlt: "Illustration of an accessible form showing visible labels, an error icon with helper text, and a valid checkmark state.",
      body:
        "<p>Forms are where users subscribe, search, and interact most directly—and where inaccessible error handling causes the highest abandonment.</p>" +
        "<h3>Five Essentials for Inclusive Forms</h3>" +
        "<ul>" +
        "<li><strong>Visible, persistent labels:</strong> Never substitute placeholder text for a real <code>&lt;label for=\"...\"&gt;</code>.</li>" +
        "<li><strong>Programmatic error association:</strong> Link hints and error messages via <code>aria-describedby</code> and mark invalid inputs with <code>aria-invalid=\"true\"</code>.</li>" +
        "<li><strong>Actionable error copy:</strong> Explain how to fix the problem (e.g., <em>\"Enter a valid email address such as alex@example.com\"</em>) instead of vague text like <em>\"Invalid input\"</em>.</li>" +
        "<li><strong>Focus management:</strong> On failed submission, move focus to the first invalid field and announce the overall status in a live region.</li>" +
        "</ul>"
    },
    "reduced-motion-zoom": {
      title: "Respecting Reduced Motion, 200% Zoom, and Older Browsers",
      category: "Keyboard & Focus",
      date: "9 Nov 2026",
      readTime: "6 min read",
      image: "assets/article-motion.svg",
      imageAlt: "Illustration showing prefers-reduced-motion CSS rule and a 2.0x fluid zoom layout.",
      body:
        "<p>True accessibility includes people with vestibular disorders, users magnifying pages to 200% or higher, and readers on older or constrained browser engines.</p>" +
        "<h3>Fluid Reflow &amp; Motion Preferences</h3>" +
        "<ul>" +
        "<li>Use relative units (<code>rem</code>, <code>%</code>, and <code>minmax(min(100%, 19.5rem), 1fr)</code>) so content reflows cleanly into a single readable column at 200% zoom without horizontal scrolling.</li>" +
        "<li>Honour <code>@media (prefers-reduced-motion: reduce)</code> by disabling smooth scroll animations and shrinking transition durations.</li>" +
        "<li>Layer CSS Grid and custom properties over solid static colour and block-layout fallbacks so older browsers still render readable, high-contrast content.</li>" +
        "</ul>"
    }
  };

  /* ------------------------------------------------------------------------
     Helper Utilities (safe across older & modern browsers)
     ------------------------------------------------------------------------ */
  function byId(id) {
    return document.getElementById(id);
  }

  function announceGlobal(message) {
    var region = byId("global-announcer");
    if (!region) {
      return;
    }
    region.textContent = "";
    window.setTimeout(function () {
      region.textContent = message;
    }, 30);
  }

  function prefersReducedMotion() {
    if (typeof window.matchMedia !== "function") {
      return false;
    }
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function safeScrollIntoView(element) {
    if (!element || typeof element.scrollIntoView !== "function") {
      return;
    }
    try {
      element.scrollIntoView({
        behavior: prefersReducedMotion() ? "auto" : "smooth",
        block: "start"
      });
    } catch (err) {
      element.scrollIntoView(true);
    }
  }

  /* ------------------------------------------------------------------------
     1. Dark / Light Theme Toggle
     ------------------------------------------------------------------------ */
  var themeToggle = byId("theme-toggle");

  function applyTheme(theme, shouldAnnounce) {
    var root = document.documentElement;
    var isDark = theme === "dark";

    root.setAttribute("data-theme", isDark ? "dark" : "light");

    if (themeToggle) {
      var iconEl = themeToggle.querySelector(".theme-icon");
      var labelEl = themeToggle.querySelector(".theme-label");

      themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      themeToggle.setAttribute(
        "aria-label",
        isDark ? "Switch to light theme" : "Switch to dark theme"
      );

      if (iconEl) {
        iconEl.innerHTML = isDark ? "&#9728;" : "&#9790;";
      }
      if (labelEl) {
        labelEl.textContent = isDark ? "Light theme" : "Dark theme";
      }
    }

    try {
      window.localStorage.setItem("accessblog-theme", isDark ? "dark" : "light");
    } catch (err) {
      /* Ignore storage errors in restricted browsing contexts */
    }

    if (shouldAnnounce) {
      announceGlobal(isDark ? "Dark theme enabled." : "Light theme enabled.");
    }
  }

  function initTheme() {
    var savedTheme = null;
    try {
      savedTheme = window.localStorage.getItem("accessblog-theme");
    } catch (err) {
      savedTheme = null;
    }

    if (savedTheme === "dark" || savedTheme === "light") {
      applyTheme(savedTheme, false);
    } else if (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches
    ) {
      applyTheme("dark", false);
    } else {
      applyTheme("light", false);
    }

    if (themeToggle) {
      themeToggle.addEventListener("click", function () {
        var current = document.documentElement.getAttribute("data-theme");
        applyTheme(current === "dark" ? "light" : "dark", true);
      });
    }
  }

  /* ------------------------------------------------------------------------
     2. Responsive Mobile Navigation & Active Link Tracking
     ------------------------------------------------------------------------ */
  var menuToggle = byId("menu-toggle");
  var primaryNav = byId("primary-nav");
  var navLinks = document.querySelectorAll(".nav-link");

  function setMenuOpen(isOpen, restoreFocus) {
    if (!menuToggle || !primaryNav) {
      return;
    }
    if (isOpen) {
      primaryNav.classList.add("is-open");
    } else {
      primaryNav.classList.remove("is-open");
    }
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );

    if (!isOpen && restoreFocus) {
      menuToggle.focus();
    }
  }

  function initNavigation() {
    if (menuToggle && primaryNav) {
      menuToggle.addEventListener("click", function () {
        var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
        setMenuOpen(!isExpanded, false);
        announceGlobal(
          !isExpanded ? "Navigation menu expanded." : "Navigation menu collapsed."
        );
      });

      document.addEventListener("keydown", function (event) {
        var key = event.key || event.keyCode;
        var isEscape = key === "Escape" || key === "Esc" || key === 27;
        if (isEscape && menuToggle.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false, true);
        }
      });

      document.addEventListener("click", function (event) {
        if (menuToggle.getAttribute("aria-expanded") !== "true") {
          return;
        }
        var header = document.querySelector(".site-header");
        if (header && !header.contains(event.target)) {
          setMenuOpen(false, false);
        }
      });
    }

    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", function () {
        for (var j = 0; j < navLinks.length; j++) {
          navLinks[j].removeAttribute("aria-current");
          navLinks[j].classList.remove("is-active");
        }
        this.setAttribute("aria-current", "page");
        this.classList.add("is-active");

        if (menuToggle && menuToggle.getAttribute("aria-expanded") === "true") {
          setMenuOpen(false, false);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Search & Accessible Category Filtering
     ------------------------------------------------------------------------ */
  var searchForm = byId("search-form");
  var searchInput = byId("article-search");
  var clearSearchBtn = byId("clear-search");
  var filterButtons = document.querySelectorAll(".filter-btn");
  var categoryJumpButtons = document.querySelectorAll(".category-jump-btn");
  var articleCards = document.querySelectorAll("#articles-grid .article-card");
  var resultsStatus = byId("results-status");
  var noResultsPanel = byId("no-results");
  var resetFiltersBtn = byId("reset-filters-btn");

  var activeCategory = "all";
  var searchQuery = "";

  function updateCategoryCounts() {
    var counts = { all: articleCards.length };
    for (var i = 0; i < articleCards.length; i++) {
      var cat = articleCards[i].getAttribute("data-category");
      counts[cat] = (counts[cat] || 0) + 1;
    }

    var countSpans = document.querySelectorAll("[data-count-for]");
    for (var j = 0; j < countSpans.length; j++) {
      var key = countSpans[j].getAttribute("data-count-for");
      countSpans[j].textContent = "(" + (counts[key] || 0) + ")";
    }
  }

  function filterArticles() {
    var trimmedQuery = searchQuery.replace(/^\s+|\s+$/g, "").toLowerCase();
    var visibleCount = 0;

    if (clearSearchBtn) {
      clearSearchBtn.hidden = trimmedQuery.length === 0;
    }

    for (var i = 0; i < articleCards.length; i++) {
      var card = articleCards[i];
      var cardCategory = card.getAttribute("data-category") || "";
      var keywords = (card.getAttribute("data-keywords") || "").toLowerCase();
      var cardText = (card.textContent || "").toLowerCase();

      var matchesCategory =
        activeCategory === "all" || cardCategory === activeCategory;
      var matchesSearch =
        trimmedQuery === "" ||
        cardText.indexOf(trimmedQuery) !== -1 ||
        keywords.indexOf(trimmedQuery) !== -1;

      if (matchesCategory && matchesSearch) {
        card.hidden = false;
        visibleCount += 1;
      } else {
        card.hidden = true;
      }
    }

    if (noResultsPanel) {
      noResultsPanel.hidden = visibleCount !== 0;
    }

    if (resultsStatus) {
      var total = articleCards.length;
      var categoryLabel =
        activeCategory === "all" ? "all categories" : activeCategory;
      var articleWord = visibleCount === 1 ? "article" : "articles";

      if (visibleCount === 0) {
        resultsStatus.textContent =
          "No articles found in " +
          categoryLabel +
          (trimmedQuery ? " matching \"" + trimmedQuery + "\"." : ".");
      } else if (trimmedQuery) {
        resultsStatus.textContent =
          "Showing " +
          visibleCount +
          " of " +
          total +
          " " +
          articleWord +
          " in " +
          categoryLabel +
          " matching \"" +
          trimmedQuery +
          "\".";
      } else if (activeCategory === "all") {
        resultsStatus.textContent = "Showing all " + total + " articles.";
      } else {
        resultsStatus.textContent =
          "Showing " +
          visibleCount +
          " " +
          articleWord +
          " in " +
          activeCategory +
          ".";
      }
    }
  }

  function setCategory(category) {
    activeCategory = category;
    for (var i = 0; i < filterButtons.length; i++) {
      var btnCat = filterButtons[i].getAttribute("data-category");
      filterButtons[i].setAttribute(
        "aria-pressed",
        btnCat === category ? "true" : "false"
      );
    }
    filterArticles();
  }

  function initSearchAndFilters() {
    updateCategoryCounts();

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        searchQuery = searchInput.value;
        filterArticles();
      });
    }

    if (searchForm) {
      searchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        if (searchInput) {
          searchQuery = searchInput.value;
        }
        filterArticles();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener("click", function () {
        searchInput.value = "";
        searchQuery = "";
        filterArticles();
        searchInput.focus();
      });
    }

    for (var i = 0; i < filterButtons.length; i++) {
      filterButtons[i].addEventListener("click", function () {
        var selected = this.getAttribute("data-category") || "all";
        setCategory(selected);
      });
    }

    for (var j = 0; j < categoryJumpButtons.length; j++) {
      categoryJumpButtons[j].addEventListener("click", function () {
        var targetCategory = this.getAttribute("data-category") || "all";
        setCategory(targetCategory);
        var articlesSection = byId("articles");
        safeScrollIntoView(articlesSection);
        if (resultsStatus) {
          resultsStatus.setAttribute("tabindex", "-1");
          resultsStatus.focus();
        }
      });
    }

    if (resetFiltersBtn) {
      resetFiltersBtn.addEventListener("click", function () {
        if (searchInput) {
          searchInput.value = "";
        }
        searchQuery = "";
        setCategory("all");
        if (searchInput) {
          searchInput.focus();
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     4. Accessible Newsletter Form Validation
     ------------------------------------------------------------------------ */
  var newsletterForm = byId("newsletter-form");
  var nameInput = byId("subscriber-name");
  var emailInput = byId("subscriber-email");
  var topicSelect = byId("subscriber-topic");
  var consentCheckbox = byId("subscriber-consent");
  var nameError = byId("name-error");
  var emailError = byId("email-error");
  var consentError = byId("consent-error");
  var newsletterStatus = byId("newsletter-status");

  function setFieldError(inputEl, errorEl, message) {
    if (!inputEl || !errorEl) {
      return;
    }
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
      errorEl.textContent = "Error: " + message;
      errorEl.hidden = false;
    } else {
      inputEl.removeAttribute("aria-invalid");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  function validateNewsletter() {
    var errors = [];
    var firstInvalid = null;

    var nameVal = nameInput ? nameInput.value.replace(/^\s+|\s+$/g, "") : "";
    if (nameVal.length < 2) {
      setFieldError(
        nameInput,
        nameError,
        "Please enter your full name (at least 2 characters)."
      );
      errors.push("Full name");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    var emailVal = emailInput ? emailInput.value.replace(/^\s+|\s+$/g, "") : "";
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(emailVal)) {
      setFieldError(
        emailInput,
        emailError,
        "Please enter a valid email address such as alex@example.com."
      );
      errors.push("Email address");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    if (consentCheckbox && !consentCheckbox.checked) {
      setFieldError(
        consentCheckbox,
        consentError,
        "Please confirm consent to receive the bi-weekly digest."
      );
      errors.push("Consent checkbox");
      firstInvalid = firstInvalid || consentCheckbox;
    } else {
      setFieldError(consentCheckbox, consentError, "");
    }

    return {
      isValid: errors.length === 0,
      errors: errors,
      firstInvalid: firstInvalid,
      name: nameVal,
      email: emailVal,
      topic: topicSelect ? topicSelect.value : "All Accessibility Topics"
    };
  }

  function initNewsletterForm() {
    if (!newsletterForm) {
      return;
    }

    var liveCheckFields = [
      { input: nameInput, error: nameError },
      { input: emailInput, error: emailError },
      { input: consentCheckbox, error: consentError }
    ];

    for (var i = 0; i < liveCheckFields.length; i++) {
      (function (pair) {
        if (!pair.input) {
          return;
        }
        var evtName = pair.input.type === "checkbox" ? "change" : "input";
        pair.input.addEventListener(evtName, function () {
          if (pair.input.getAttribute("aria-invalid") === "true") {
            validateNewsletter();
          }
        });
      })(liveCheckFields[i]);
    }

    newsletterForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var result = validateNewsletter();

      if (!result.isValid) {
        if (newsletterStatus) {
          newsletterStatus.className = "form-status is-error";
          newsletterStatus.textContent =
            "Submission paused (" +
            result.errors.length +
            (result.errors.length === 1 ? " error" : " errors") +
            "): please check " +
            result.errors.join(", ") +
            ".";
          newsletterStatus.hidden = false;
        }
        if (result.firstInvalid) {
          result.firstInvalid.focus();
        }
        return;
      }

      if (newsletterStatus) {
        newsletterStatus.className = "form-status is-success";
        newsletterStatus.textContent =
          "Thank you, " +
          result.name +
          "! You are subscribed to AccessBlog (" +
          result.topic +
          ") at " +
          result.email +
          ".";
        newsletterStatus.hidden = false;
      }

      newsletterForm.reset();
      announceGlobal("Newsletter subscription confirmed for " + result.name + ".");
    });
  }

  /* ------------------------------------------------------------------------
     5. Accessible Article Reader Modal Dialog (Focus Trap & Escape)
     ------------------------------------------------------------------------ */
  var modalBackdrop = byId("article-modal");
  var modalDialog = modalBackdrop ? modalBackdrop.querySelector(".modal-dialog") : null;
  var modalCloseBtn = byId("modal-close");
  var modalCloseBottomBtn = byId("modal-close-bottom");
  var modalCategory = byId("modal-category");
  var modalTitle = byId("modal-title");
  var modalMeta = byId("modal-meta");
  var modalImage = byId("modal-image");
  var modalBody = byId("modal-body");
  var lastTriggerBtn = null;

  function getFocusableInModal() {
    if (!modalDialog) {
      return [];
    }
    var selector =
      "a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
    return modalDialog.querySelectorAll(selector);
  }

  function openArticleModal(articleId, triggerEl) {
    var data = ARTICLES[articleId];
    if (!data || !modalBackdrop) {
      return;
    }

    lastTriggerBtn = triggerEl || document.activeElement;

    if (modalCategory) {
      modalCategory.textContent = data.category;
    }
    if (modalTitle) {
      modalTitle.textContent = data.title;
    }
    if (modalMeta) {
      modalMeta.textContent = "Published " + data.date + " \u00B7 " + data.readTime;
    }
    if (modalImage) {
      modalImage.src = data.image;
      modalImage.alt = data.imageAlt;
    }
    if (modalBody) {
      modalBody.innerHTML = data.body;
    }

    modalBackdrop.hidden = false;
    document.body.classList.add("modal-open");

    if (modalDialog) {
      modalDialog.scrollTop = 0;
    }

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    } else if (modalDialog) {
      modalDialog.focus();
    }

    announceGlobal("Opened article: " + data.title);
  }

  function closeArticleModal() {
    if (!modalBackdrop || modalBackdrop.hidden) {
      return;
    }
    modalBackdrop.hidden = true;
    document.body.classList.remove("modal-open");

    if (lastTriggerBtn && typeof lastTriggerBtn.focus === "function") {
      lastTriggerBtn.focus();
    }
    announceGlobal("Closed article reader.");
  }

  function initArticleModal() {
    var readButtons = document.querySelectorAll(".read-article-btn");
    for (var i = 0; i < readButtons.length; i++) {
      readButtons[i].addEventListener("click", function () {
        var id = this.getAttribute("data-article-id");
        openArticleModal(id, this);
      });
    }

    if (modalCloseBtn) {
      modalCloseBtn.addEventListener("click", closeArticleModal);
    }
    if (modalCloseBottomBtn) {
      modalCloseBottomBtn.addEventListener("click", closeArticleModal);
    }

    if (modalBackdrop) {
      modalBackdrop.addEventListener("click", function (event) {
        if (event.target === modalBackdrop) {
          closeArticleModal();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      if (!modalBackdrop || modalBackdrop.hidden) {
        return;
      }

      var key = event.key || event.keyCode;
      if (key === "Escape" || key === "Esc" || key === 27) {
        event.preventDefault();
        closeArticleModal();
        return;
      }

      if (key === "Tab" || key === 9) {
        var focusables = getFocusableInModal();
        if (!focusables.length) {
          return;
        }
        var first = focusables[0];
        var last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Initialize All Modules on DOM Ready
     ------------------------------------------------------------------------ */
  function init() {
    initTheme();
    initNavigation();
    initSearchAndFilters();
    initNewsletterForm();
    initArticleModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
