// ===== ARMENIANFLOW PROGRESS, STREAKS, ACHIEVEMENTS & SRS SYSTEM =====

// Global Initializations
document.addEventListener("DOMContentLoaded", () => {
  initStreak();
  checkAndUnlockBadges();
});

// 1. STREAK SYSTEM
function initStreak() {
  const todayStr = new Date().toISOString().split("T")[0];
  const lastActive = localStorage.getItem("streak_last_active");
  let streak = parseInt(localStorage.getItem("streak_count")) || 0;

  if (!lastActive) {
    // First time
    streak = 1;
    localStorage.setItem("streak_count", 1);
    localStorage.setItem("streak_last_active", todayStr);
  } else {
    const lastDate = new Date(lastActive);
    const todayDate = new Date(todayStr);
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      // Consecutive day
      streak += 1;
      localStorage.setItem("streak_count", streak);
      localStorage.setItem("streak_last_active", todayStr);
      showToast(`🔥 Daily Streak Active! You are on a ${streak}-day streak!`);
    } else if (diffDays > 1) {
      // Broken streak
      streak = 1;
      localStorage.setItem("streak_count", 1);
      localStorage.setItem("streak_last_active", todayStr);
    }
  }
}

// Get Current Streak
function getStreakCount() {
  return parseInt(localStorage.getItem("streak_count")) || 1;
}

// 2. VOCABULARY MASTERY SYSTEM
// States: "new", "learning", "known", "mastered"
function updateWordMastery(lang, word, stateChange) {
  const key = `vocab_mastery_${lang.toLowerCase()}_${word}`;
  let currentState = localStorage.getItem(key) || "new";

  let newState = currentState;
  if (stateChange === "learn" && currentState === "new") {
    newState = "learning";
  } else if (stateChange === "correct") {
    if (currentState === "new" || currentState === "learning") {
      newState = "known";
    } else if (currentState === "known") {
      newState = "mastered";
    }
  } else if (stateChange === "incorrect") {
    if (currentState === "mastered" || currentState === "known") {
      newState = "learning";
    }
  } else if (["new", "learning", "known", "mastered"].includes(stateChange)) {
    newState = stateChange;
  }

  localStorage.setItem(key, newState);
  
  if (newState !== "new") {
    localStorage.setItem(`learned_${word}`, "true");
  }

  checkAndUnlockBadges();
  return newState;
}

function getWordMastery(lang, word) {
  return localStorage.getItem(`vocab_mastery_${lang.toLowerCase()}_${word}`) || "new";
}

// 3. PROGRESS STATISTICS
async function getLanguageProgress(langName, data) {
  const lang = langName.toLowerCase();
  
  // 1. Character Progress
  const characters = data.characters || [];
  const totalChars = characters.length;
  
  let visitedChars = 0;
  characters.forEach(c => {
    if (localStorage.getItem(`visited_${lang}_${c.char_upper}`)) visitedChars++;
  });

  // 2. Story Progress
  const stories = data.stories || {};
  const totalStories = Object.keys(stories).length;
  let completedStories = 0;
  Object.keys(stories).forEach(key => {
    if (localStorage.getItem(`story_completed_${lang}_${key}`)) completedStories++;
  });

  // 3. Vocabulary Progress
  let wordSet = new Set();
  if (data.stories) {
    Object.values(data.stories).forEach(story => {
      if (story.content) {
        story.content.forEach(item => {
          if (item.word && ![".", "?", ":", "!", ",", "։", "՝"].includes(item.word)) {
            wordSet.add(item.word);
          }
        });
      }
    });
  }
  const totalWords = wordSet.size || 50; // fallback matching db
  let learnedWords = 0;
  let masteredWords = 0;
  wordSet.forEach(word => {
    const m = getWordMastery(lang, word);
    if (m !== "new") learnedWords++;
    if (m === "mastered") masteredWords++;
  });

  // Calculations
  const charPct = totalChars > 0 ? Math.round((visitedChars / totalChars) * 100) : 0;
  const storyPct = totalStories > 0 ? Math.round((completedStories / totalStories) * 100) : 0;
  const vocabPct = totalWords > 0 ? Math.round((learnedWords / totalWords) * 100) : 0;

  // Weighted overall: 40% Characters, 30% Stories, 30% Vocabulary
  const overallPct = Math.round((charPct * 0.4) + (storyPct * 0.3) + (vocabPct * 0.3));

  return {
    totalChars,
    visitedChars,
    charPct,
    totalStories,
    completedStories,
    storyPct,
    totalWords,
    learnedWords,
    masteredWords,
    vocabPct,
    overallPct
  };
}

// 4. SPACED REPETITION SYSTEM (SM-2 Algorithm)
function updateSRSCard(lang, itemKey, quality) {
  const storageKey = `srs_${lang.toLowerCase()}_${itemKey}`;
  let card = JSON.parse(localStorage.getItem(storageKey));

  if (!card) {
    card = {
      interval: 1, // days
      ease: 2.5,
      repetitions: 0,
      nextReview: Date.now()
    };
  }

  if (quality >= 3) {
    if (card.repetitions === 0) {
      card.interval = 1;
    } else if (card.repetitions === 1) {
      card.interval = 6;
    } else {
      card.interval = Math.round(card.interval * card.ease);
    }
    card.repetitions++;
  } else {
    card.repetitions = 0;
    card.interval = 1;
  }

  card.ease = card.ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  if (card.ease < 1.3) card.ease = 1.3;
  
  // Upper limit review bounds
  if (card.interval > 365) card.interval = 365;

  card.nextReview = Date.now() + card.interval * 24 * 60 * 60 * 1000;
  
  localStorage.setItem(storageKey, JSON.stringify(card));
  return card;
}

function getSRSCard(lang, itemKey) {
  const storageKey = `srs_${lang.toLowerCase()}_${itemKey}`;
  return JSON.parse(localStorage.getItem(storageKey)) || null;
}

// 5. GAMIFICATION & BADGES
const BADGES = [
  { id: "first_lesson", title: "First Steps 👣", desc: "Explore Armenian letters for the first time.", requirement: "visited_chars >= 1" },
  { id: "character_master", title: "Alphabet Master 🔤", desc: "Unlock 15 letters in Armenian.", requirement: "total_visited_chars >= 15" },
  { id: "first_quiz", title: "Curious Mind 🧪", desc: "Finish a quiz session.", requirement: "quizzes_taken >= 1" },
  { id: "quiz_master", title: "Quiz Champ 🏆", desc: "Get a score of 5 or higher in any quiz.", requirement: "quiz_high_score >= 5" },
  { id: "first_story", title: "Culture Reader 📖", desc: "Finish reading your first cultural story.", requirement: "stories_completed >= 1" },
  { id: "word_scholar", title: "Word Scholar 🎓", desc: "Mark 15 vocabulary items as known or mastered.", requirement: "total_words_learned >= 15" },
  { id: "streak_7", title: "Dedication 🔥", desc: "Maintain a 7-day learning streak.", requirement: "streak >= 7" },
  { id: "streak_30", title: "Unstoppable 🌟", desc: "Maintain a 30-day learning streak.", requirement: "streak >= 30" }
];

function checkAndUnlockBadges() {
  const streak = getStreakCount();
  const quizHighScore = parseInt(localStorage.getItem("quiz_high_score")) || 0;
  const quizzesTaken = parseInt(localStorage.getItem("quizzes_taken")) || 0;

  let totalVisitedChars = 0;
  let storiesCompleted = 0;
  let totalWordsLearned = 0;

  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    
    if (key.startsWith("visited_armenian_")) {
      totalVisitedChars++;
    }
    
    if (key.startsWith("story_completed_armenian_")) {
      storiesCompleted++;
    }

    if (key.startsWith("vocab_mastery_armenian_")) {
      const state = localStorage.getItem(key);
      if (state === "known" || state === "mastered") {
        totalWordsLearned++;
      }
    }
  }

  const visitedChars = totalVisitedChars;

  BADGES.forEach(badge => {
    if (localStorage.getItem(`badge_unlocked_armenian_${badge.id}`) === "true") return;

    let unlocked = false;
    try {
      const rule = badge.requirement
        .replace("total_visited_chars", totalVisitedChars)
        .replace("visited_chars", visitedChars)
        .replace("quizzes_taken", quizzesTaken)
        .replace("quiz_high_score", quizHighScore)
        .replace("stories_completed", storiesCompleted)
        .replace("total_words_learned", totalWordsLearned)
        .replace("streak", streak);

      unlocked = eval(rule);
    } catch (e) {
      console.error("Error evaluating badge rule:", e);
    }

    if (unlocked) {
      localStorage.setItem(`badge_unlocked_armenian_${badge.id}`, "true");
      showBadgeUnlockNotification(badge);
    }
  });
}

// 6. TOAST NOTIFICATION AND POPUP UI
function showToast(message) {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    container.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    `;
    document.body.appendChild(container);
  }

  const existing = Array.from(container.children).find(t => t.innerText === message);
  if (existing) return;

  const toast = document.createElement("div");
  toast.style.cssText = `
    background: rgba(11, 15, 25, 0.95);
    color: white;
    padding: 12px 20px;
    border-radius: 12px;
    box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5);
    border: 1px solid rgba(234, 179, 8, 0.4);
    font-family: system-ui, -apple-system, sans-serif;
    font-size: 14px;
    font-weight: 500;
    display: flex;
    align-items: center;
    gap: 10px;
    backdrop-filter: blur(8px);
    transform: translateY(50px);
    opacity: 0;
    transition: all 0.4s cubic-bezier(0.175, 0.885, 0.320, 1.275);
    max-width: 350px;
    pointer-events: auto;
  `;
  toast.innerText = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.transform = "translateY(0)";
    toast.style.opacity = "1";
  }, 50);

  setTimeout(() => {
    toast.style.transform = "translateY(-20px)";
    toast.style.opacity = "0";
    setTimeout(() => {
      toast.remove();
    }, 400);
  }, 4000);
}

function showBadgeUnlockNotification(badge) {
  const container = document.createElement("div");
  container.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.75);
    backdrop-filter: blur(10px);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 10000;
    opacity: 0;
    transition: opacity 0.4s ease;
  `;

  const card = document.createElement("div");
  card.style.cssText = `
    background: linear-gradient(135deg, #161c2d 0%, #0b0f19 100%);
    border: 2px solid #eab308;
    border-radius: 24px;
    padding: 40px;
    text-align: center;
    max-width: 400px;
    width: 85%;
    box-shadow: 0 25px 50px -12px rgba(234, 179, 8, 0.25);
    transform: scale(0.8) rotate(-2deg);
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.320, 1.275);
    font-family: system-ui, sans-serif;
    color: white;
  `;

  card.innerHTML = `
    <div style="font-size: 80px; margin-bottom: 20px; animation: pulse 2s infinite;">${badge.title.split(" ").slice(-1)[0] || "🏆"}</div>
    <h2 style="color: #eab308; margin: 0 0 10px 0; font-size: 26px;">Achievement Unlocked!</h2>
    <h3 style="font-size: 22px; margin: 0 0 15px 0;">${badge.title}</h3>
    <p style="color: #94a3b8; font-size: 16px; margin: 0 0 30px 0; line-height: 1.5;">${badge.desc}</p>
    <button style="
      background: #eab308;
      color: black;
      border: none;
      padding: 12px 30px;
      font-size: 16px;
      font-weight: bold;
      border-radius: 12px;
      cursor: pointer;
      width: 100%;
      box-shadow: 0 4px 14px rgba(234, 179, 8, 0.4);
      transition: all 0.2s;
    " onclick="this.parentElement.parentElement.remove()">Awesome!</button>
  `;

  container.appendChild(card);
  document.body.appendChild(container);

  setTimeout(() => {
    container.style.opacity = "1";
    card.style.transform = "scale(1) rotate(0deg)";
  }, 50);

  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    osc.connect(gain);
    gain.connect(context.destination);
    
    osc.type = "sine";
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.1, context.currentTime + 0.1);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.8);
    
    osc.frequency.setValueAtTime(523.25, context.currentTime); // C5
    osc.frequency.setValueAtTime(659.25, context.currentTime + 0.15); // E5
    osc.frequency.setValueAtTime(783.99, context.currentTime + 0.3); // G5
    osc.frequency.setValueAtTime(1046.50, context.currentTime + 0.45); // C6
    
    osc.start(context.currentTime);
    osc.stop(context.currentTime + 0.8);
  } catch (e) {
    // Sound synthesis failure is fine
  }
}
