// ===== ARMENIANFLOW SENTENCE BUILDER CONTROLLER =====

let sentencesData = [];
let wordPool = [];

// Session variables
let currentIndex = 0;
let activeTense = "present";
let selectedWords = [];

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  if (!db || !db.sentences || db.sentences.length === 0) {
    document.getElementById("englishSentencePrompt").innerText = "Error loading database ❌";
    return;
  }

  sentencesData = db.sentences;

  // Resolve session values from localStorage
  const savedIndex = localStorage.getItem("armenian_sentence_index");
  if (savedIndex !== null) {
    currentIndex = parseInt(savedIndex);
  }
  const savedTense = localStorage.getItem("armenian_sentence_tense");
  if (savedTense !== null) {
    activeTense = savedTense;
  }

  // Build the global distractor word pool
  buildGlobalWordPool();

  // Load first sentence
  loadSentence();

  // Setup control listeners
  initControls();
});

// Extract all Armenian words from all tenses to use as option distractors
function buildGlobalWordPool() {
  const pool = new Set();
  sentencesData.forEach(item => {
    ["present", "past", "future"].forEach(t => {
      const words = item.armenian[t];
      if (words && Array.isArray(words)) {
        words.forEach(w => {
          if (w.trim() !== "") pool.add(w.trim());
        });
      }
    });
  });
  wordPool = Array.from(pool);
}

function loadSentence() {
  if (currentIndex < 0 || currentIndex >= sentencesData.length) {
    currentIndex = 0;
  }

  // Update tense buttons active class
  const tenses = ["present", "past", "future"];
  tenses.forEach(t => {
    const btn = document.getElementById(`tense${capitalizeFirstLetter(t)}`);
    if (t === activeTense) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });

  const sentenceObj = sentencesData[currentIndex];
  if (!sentenceObj) return;

  localStorage.setItem("armenian_sentence_index", currentIndex);
  localStorage.setItem("armenian_sentence_tense", activeTense);

  // Clear workspace
  selectedWords = [];
  document.getElementById("checkResult").innerText = "";
  document.getElementById("checkResult").style.color = "";
  
  // Set English prompt
  document.getElementById("englishSentencePrompt").innerText = sentenceObj.english[activeTense];

  // Render workspace components
  renderSelectedWords();
  generateWordOptions();
}

function renderSelectedWords() {
  const zone = document.getElementById("selectedWordsZone");
  zone.innerHTML = "";

  if (selectedWords.length === 0) {
    zone.innerHTML = `<span style="color: var(--text-secondary); font-size: 14px; font-style: italic;">Tap words below to assemble...</span>`;
    return;
  }

  selectedWords.forEach((word, idx) => {
    const pill = document.createElement("span");
    pill.className = "word-token";
    pill.innerHTML = `${word} <span style="font-size: 11px; opacity: 0.6; margin-left: 2px;">✕</span>`;
    
    // Clicking word pill inside drop zone removes it (undo action)
    pill.onclick = () => {
      selectedWords.splice(idx, 1);
      renderSelectedWords();
      generateWordOptions();
      document.getElementById("checkResult").innerText = "";
    };
    
    zone.appendChild(pill);
  });
}

function generateWordOptions() {
  const bank = document.getElementById("scrambledWordBank");
  bank.innerHTML = "";

  const sentenceObj = sentencesData[currentIndex];
  const correctWords = sentenceObj.armenian[activeTense];

  // If already fully assembled, hide the word bank options
  if (selectedWords.length >= correctWords.length) {
    bank.innerHTML = `<span style="color: var(--color-primary); font-size: 14px; font-weight: bold; animation: popIn 0.3s;">Sentence built! Click 'Verify' below.</span>`;
    return;
  }

  // Get the next correct word token
  const nextCorrectWord = correctWords[selectedWords.length];

  // Build options deck: next correct word + 3 distractors
  const options = [nextCorrectWord];

  // Gather distractors that are not equal to the next correct word
  const distractors = wordPool.filter(w => w !== nextCorrectWord && !selectedWords.includes(w));
  
  // Choose 3 random unique distractors
  const chosenDistractors = [];
  while (chosenDistractors.length < 3 && distractors.length > 0) {
    const idx = Math.floor(Math.random() * distractors.length);
    const chosen = distractors.splice(idx, 1)[0];
    chosenDistractors.push(chosen);
  }

  // Merge and shuffle options list
  const combined = [...options, ...chosenDistractors];
  combined.sort(() => Math.random() - 0.5);

  // Render option buttons
  combined.forEach(word => {
    const btn = document.createElement("button");
    btn.className = "word-token";
    btn.innerText = word;
    
    btn.onclick = () => {
      selectedWords.push(word);
      renderSelectedWords();
      generateWordOptions();
    };

    bank.appendChild(btn);
  });
}

function checkSentence() {
  const result = document.getElementById("checkResult");
  const sentenceObj = sentencesData[currentIndex];
  const correctWords = sentenceObj.armenian[activeTense];

  if (selectedWords.length !== correctWords.length) {
    result.innerText = "⚠️ Assemble all word tokens first!";
    result.style.color = "var(--color-secondary)";
    return;
  }

  const correctStr = correctWords.join(" ");
  const userStr = selectedWords.join(" ");

  if (correctStr === userStr) {
    result.innerText = "✅ Correct! Excellent grammar!";
    result.style.color = "var(--color-primary)";
    
    // Play success beep
    playQuizSound(true);

    // Speak translation sentence aloud
    speakArmenian(correctStr, "");
  } else {
    result.innerText = `❌ Incorrect. Try again!\nCorrect order: ${correctStr}`;
    result.style.color = "var(--color-danger)";
    
    // Play buzzer
    playQuizSound(false);
  }
}

function initControls() {
  // Navigation hooks
  document.getElementById("btnPrevSentence").onclick = () => {
    currentIndex = (currentIndex - 1 + sentencesData.length) % sentencesData.length;
    loadSentence();
  };
  document.getElementById("btnNextSentence").onclick = () => {
    currentIndex = (currentIndex + 1) % sentencesData.length;
    loadSentence();
  };

  // Check button hook
  document.getElementById("btnCheckSentence").onclick = checkSentence;

  // Tense selection hooks
  const tenses = ["present", "past", "future"];
  tenses.forEach(t => {
    document.getElementById(`tense${capitalizeFirstLetter(t)}`).onclick = () => {
      activeTense = t;
      loadSentence();
    };
  });
}

// Capitalize first letter helper
function capitalizeFirstLetter(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// Reuse synthesised audio beeps for correct/incorrect clicks
function playQuizSound(isSuccess) {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.connect(gain);
    gain.connect(context.destination);
    
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, context.currentTime + 0.05);
    
    if (isSuccess) {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, context.currentTime); // C5
      osc.frequency.setValueAtTime(659.25, context.currentTime + 0.1); // E5
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.4);
      osc.start(context.currentTime);
      osc.stop(context.currentTime + 0.4);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(180.00, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
      osc.start(context.currentTime);
      osc.stop(context.currentTime + 0.3);
    }
  } catch (e) {}
}
