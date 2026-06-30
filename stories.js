// ===== ARMENIANFLOW STORIES LIBRARY CONTROLLER =====

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  const listContainer = document.getElementById("storiesListContainer");
  
  if (!db || !db.stories || Object.keys(db.stories).length === 0) {
    listContainer.innerHTML = `
      <div class="glass-card" style="text-align: center; color: var(--color-danger);">
        Failed to load reading library. Please try again.
      </div>
    `;
    return;
  }

  listContainer.innerHTML = "";

  // Render each story card
  Object.keys(db.stories).forEach(key => {
    const story = db.stories[key];
    const totalWords = story.content ? story.content.filter(w => !["։", "՝", ".", "?", "!", ","].includes(w.word)).length : 0;
    
    // Check completion state
    const isCompleted = localStorage.getItem(`story_completed_armenian_${key}`) === "true";
    const badgeText = isCompleted ? "✓ Completed" : "Start Reading →";
    const badgeClass = isCompleted ? "story-badge completed" : "story-badge";

    const card = document.createElement("div");
    card.className = "glass-card story-card";
    
    card.innerHTML = `
      <div>
        <div class="story-card-title">${story.title}</div>
        <div class="story-card-subtitle">${totalWords} vocabulary words</div>
      </div>
      <span class="${badgeClass}">${badgeText}</span>
    `;

    // Click handler to open active story
    card.onclick = () => {
      localStorage.setItem("currentStory", key);
      window.location.href = "storyViewer.html";
    };

    listContainer.appendChild(card);
  });
});
