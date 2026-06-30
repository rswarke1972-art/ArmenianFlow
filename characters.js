// ===== ARMENIANFLOW ALPHABET GRID MANAGER =====

let charactersData = [];
let currentCategoryFilter = "all";
let currentCaseFilter = "both";

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  if (!db || !db.characters) {
    document.getElementById("alphabetGrid").innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--color-danger);">Failed to load Armenian alphabet.</p>`;
    return;
  }
  
  charactersData = db.characters;

  // Retrieve saved filters
  const savedCat = localStorage.getItem("selected_category_filter");
  if (savedCat) {
    currentCategoryFilter = savedCat;
    localStorage.removeItem("selected_category_filter"); // clear one-shot filter
  }

  // Init filter UI tabs
  initFilters();

  // Initial render
  renderGrid();

  // Scroll event for scroll position saving
  window.addEventListener("scroll", () => {
    localStorage.setItem("armenian_scroll_position", window.scrollY);
  });
});

// Setup filters UI controls
function initFilters() {
  const tabAll = document.getElementById("tabAll");
  const tabVowel = document.getElementById("tabVowel");
  const tabConsonant = document.getElementById("tabConsonant");
  const caseSelect = document.getElementById("caseSelect");

  const tabs = [
    { el: tabAll, val: "all" },
    { el: tabVowel, val: "Vowel" },
    { el: tabConsonant, val: "Consonant" }
  ];

  // Set active tab based on saved state
  tabs.forEach(tab => {
    if (tab.val === currentCategoryFilter) {
      tab.el.classList.add("active");
    } else {
      tab.el.classList.remove("active");
    }

    tab.el.addEventListener("click", () => {
      tabs.forEach(t => t.el.classList.remove("active"));
      tab.el.classList.add("active");
      currentCategoryFilter = tab.val;
      renderGrid();
    });
  });

  // Casing selector listener
  caseSelect.value = currentCaseFilter;
  caseSelect.addEventListener("change", (e) => {
    currentCaseFilter = e.target.value;
    renderGrid();
  });
}

// Render letters cards
function renderGrid() {
  const grid = document.getElementById("alphabetGrid");
  grid.innerHTML = "";

  const filtered = charactersData.filter(c => {
    if (currentCategoryFilter === "all") return true;
    return c.category === currentCategoryFilter;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary);">No letters match this classification.</p>`;
    return;
  }

  filtered.forEach((charObj, index) => {
    const card = document.createElement("div");
    card.className = "char-card";

    // Set visited state styling
    const isVisited = localStorage.getItem("visited_armenian_" + charObj.char_upper) === "true";
    if (isVisited) {
      card.classList.add("visited");
    }

    // Determine glyph to display
    let displayGlyph = "";
    if (currentCaseFilter === "both") {
      displayGlyph = `${charObj.char_upper} ${charObj.char_lower}`;
    } else if (currentCaseFilter === "upper") {
      displayGlyph = charObj.char_upper;
    } else {
      displayGlyph = charObj.char_lower;
    }

    card.innerHTML = `
      <div class="char-card-glyph">${displayGlyph}</div>
      <div class="char-card-sound">${charObj.name} (${charObj.sound})</div>
    `;

    // Click handler to store details and navigate to tracing view
    card.onclick = () => {
      const originalIdx = charactersData.findIndex(c => c.char_upper === charObj.char_upper);
      
      localStorage.setItem("character", JSON.stringify({
        char_upper: charObj.char_upper,
        char_lower: charObj.char_lower,
        sound: charObj.sound,
        name: charObj.name,
        example: charObj.examples.full.word,
        meaning: charObj.examples.full.meaning,
        transliteration: charObj.examples.full.transliteration
      }));

      localStorage.setItem("lastIndex", originalIdx >= 0 ? originalIdx : 0);
      localStorage.setItem("visited_armenian_" + charObj.char_upper, "true");
      
      // Unlock badge check for exploring letters
      checkAndUnlockBadges();

      window.location.href = "viewer.html";
    };

    grid.appendChild(card);
  });

  restoreScroll();
}

// Restore scroll position helper
function restoreScroll() {
  setTimeout(() => {
    const lastIndex = localStorage.getItem("lastIndex");
    if (lastIndex !== null) {
      const cards = document.querySelectorAll(".char-card");
      // Find matching card if index fits
      const targetCard = cards[lastIndex];
      if (targetCard) {
        targetCard.scrollIntoView({
          behavior: "auto",
          block: "center"
        });
        localStorage.removeItem("lastIndex"); // clean one-shot focus
        return;
      }
    }

    const scrollPos = localStorage.getItem("armenian_scroll_position");
    if (scrollPos) {
      window.scrollTo(0, parseInt(scrollPos));
    }
  }, 80);
}
