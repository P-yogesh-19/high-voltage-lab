(function () {
  "use strict";

  // 1. Mobile Navigation Toggle
  var navToggle = document.getElementById("nav-toggle");
  var navMobile = document.getElementById("nav-mobile");
  if (navToggle && navMobile) {
    navToggle.addEventListener("click", function () {
      var expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navMobile.classList.toggle("open");
    });
  }

  // 2. Code Block Copy Buttons
  document.querySelectorAll(".copy-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var wrap = btn.closest(".code-block-wrap");
      var codeEl = wrap ? wrap.querySelector("pre code") : null;
      if (!codeEl) return;
      var text = codeEl.innerText;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          btn.textContent = "Copied!";
          btn.classList.add("copied");
          setTimeout(function () {
            btn.textContent = "Copy";
            btn.classList.remove("copied");
          }, 1800);
        });
      }
    });
  });

  // 3. YouTube Click-to-Load Facade (keeps Lighthouse Performance 95+)
  document.querySelectorAll(".video-facade[data-video-id]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-video-id");
      var title = btn.getAttribute("data-video-title") || "High Voltage Lab Video";
      var iframe = document.createElement("iframe");
      iframe.className = "video-iframe";
      iframe.src =
        "https://www.youtube-nocookie.com/embed/" +
        encodeURIComponent(id) +
        "?autoplay=1&rel=0";
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      btn.replaceWith(iframe);
    });
  });

  // 4. Client-Side Search Modal
  var searchModal = document.getElementById("search-modal");
  var searchOpenBtns = document.querySelectorAll("[data-open-search]");
  var searchCloseBtn = document.getElementById("search-close");
  var searchInput = document.getElementById("search-input");
  var searchResults = document.getElementById("search-results");
  var searchIndex = null;

  function openSearch() {
    if (!searchModal) return;
    searchModal.classList.add("open");
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    loadSearchIndex();
  }

  function closeSearch() {
    if (!searchModal) return;
    searchModal.classList.remove("open");
  }

  function loadSearchIndex() {
    if (searchIndex) {
      renderResults("");
      return;
    }
    var indexUrl = searchModal.getAttribute("data-search-url") || "/search-index.json";
    fetch(indexUrl)
      .then(function (r) {
        return r.json();
      })
      .then(function (data) {
        searchIndex = data;
        renderResults(searchInput ? searchInput.value : "");
      })
      .catch(function () {
        if (searchResults) {
          searchResults.innerHTML =
            '<div class="search-empty">Unable to load search index.</div>';
        }
      });
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function renderResults(query) {
    if (!searchResults || !searchIndex) return;
    var q = query.trim().toLowerCase();
    var matches = searchIndex.filter(function (item) {
      if (!q) return true;
      var hay = (
        item.title +
        " " +
        item.description +
        " " +
        item.categoryName +
        " " +
        (item.tags || []).join(" ")
      ).toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      searchResults.innerHTML =
        '<div class="search-empty">No tutorials matched "' +
        escapeHtml(query) +
        '". Try "ESP32", "K-Map", "Clock", or "Arduino".</div>';
      return;
    }

    searchResults.innerHTML = matches
      .slice(0, 10)
      .map(function (item) {
        return (
          '<a class="search-result-item" href="' +
          escapeHtml(item.url) +
          '">' +
          '<div class="search-result-meta">' +
          escapeHtml(item.categoryName) +
          " · " +
          escapeHtml(item.readingTime) +
          "</div>" +
          "<strong>" +
          escapeHtml(item.title) +
          "</strong>" +
          "</a>"
        );
      })
      .join("");
  }

  searchOpenBtns.forEach(function (btn) {
    btn.addEventListener("click", openSearch);
  });

  if (searchCloseBtn) {
    searchCloseBtn.addEventListener("click", closeSearch);
  }

  if (searchModal) {
    searchModal.addEventListener("click", function (e) {
      if (e.target === searchModal) closeSearch();
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderResults(searchInput.value);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeSearch();
    if (
      e.key === "/" &&
      document.activeElement &&
      ["INPUT", "TEXTAREA"].indexOf(document.activeElement.tagName) === -1
    ) {
      e.preventDefault();
      openSearch();
    }
  });
})();
