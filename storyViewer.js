// ===== ARMENIANFLOW STORY VIEWER CONTROLLER =====

let storyKey = "story1";
let storyData = null;

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  
  // Resolve selected story key
  const savedKey = localStorage.getItem("currentStory");
  if (savedKey) {
    storyKey = savedKey;
  }

  if (!db || !db.stories || !db.stories[storyKey]) {
    document.getElementById("storyTitleDisplay").innerText = "Error Loading Story";
    return;
  }

  storyData = db.stories[storyKey];

  // Load story details
  loadStory();

  // Bind controls
  initControls();
});

function loadStory() {
  document.getElementById("storyTitleDisplay").innerText = storyData.title;

  const container = document.getElementById("storyTextContainer");
  container.innerHTML = "";

  if (!storyData.content || storyData.content.length === 0) {
    container.innerHTML = "<p>No content in this story.</p>";
    return;
  }

  storyData.content.forEach(item => {
    const span = document.createElement("span");
    span.innerText = item.word;

    // Check if item is a standard punctuation mark
    const isPunctuation = [".", "?", "!", ":", ",", "։", "՝"].includes(item.word);
    
    if (isPunctuation) {
      // Just render standard symbol spacing without interactive hover overlays
      span.style.marginRight = "6px";
      span.style.color = "var(--text-secondary)";
    } else {
      // Add hover styling and tap events
      span.className = "story-word";
      span.style.marginRight = "8px";
      span.style.cursor = "pointer";
      span.onclick = (e) => {
        e.stopPropagation(); // Stop close events from triggering
        showWordDefinition(item);
      };
    }

    container.appendChild(span);
  });
}

function showWordDefinition(item) {
  const popup = document.getElementById("definitionPopup");
  
  // Populate details
  document.getElementById("popupWord").innerText = item.word;
  document.getElementById("popupPronounce").innerText = item.sound;
  document.getElementById("popupMeaning").innerText = item.meaning;

  // Speak automatically
  speakArmenian(item.word, item.sound);

  // Set up click speak button callback
  document.getElementById("btnSpeakPopupWord").onclick = () => {
    speakArmenian(item.word, item.sound);
  };

  // Display popup details
  popup.style.display = "block";

  // Track progress: mark word as learning
  updateWordMastery("Armenian", item.word, "learn");
}

function hidePopup() {
  document.getElementById("definitionPopup").style.display = "none";
}

function initControls() {
  // Close button
  document.getElementById("btnClosePopup").onclick = () => hidePopup();

  // Complete story button
  document.getElementById("btnCompleteStory").onclick = () => {
    localStorage.setItem(`story_completed_armenian_${storyKey}`, "true");
    
    // Check achievements unlock
    checkAndUnlockBadges();

    showToast("Story Completed! Great reading practice! 📚");

    // Wait and redirect back to library list
    setTimeout(() => {
      window.location.href = "stories.html";
    }, 1500);
  };

  // Click outside to dismiss word popup
  document.addEventListener("click", (e) => {
    const popup = document.getElementById("definitionPopup");
    if (!popup || popup.style.display === "none") return;

    if (!popup.contains(e.target) && !e.target.classList.contains("story-word")) {
      hidePopup();
    }
  });
}
