// ===== ARMENIANFLOW SRS FLASHCARDS CONTROLLER =====

let charactersData = [];
let dueList = [];
let activeChar = null;
let sessionReviewAll = false;

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  if (!db || !db.characters || db.characters.length === 0) {
    console.error("Failed to load characters database for flashcards");
    return;
  }

  charactersData = db.characters;

  // Initialize review deck
  buildDeck();

  // Setup click bindings
  initControls();

  // Load first card
  loadNextCard();
});

// Filter card database to construct due reviews deck
function buildDeck() {
  dueList = [];
  const now = Date.now();

  charactersData.forEach(c => {
    const record = getSRSCard("Armenian", c.char_upper);
    
    // If no record exists, it is a new card (due).
    // If record exists and next review date is past or equal to now, it is due.
    if (!record || record.nextReview <= now) {
      dueList.push(c);
    }
  });

  // Shuffle due reviews to prevent consecutive pattern leakage
  shuffleArray(dueList);

  // Update deck counter display
  updateDueCounter();
}

function updateDueCounter() {
  const counter = document.getElementById("dueCounterDisplay");
  if (sessionReviewAll) {
    counter.innerText = `Full practice: ${dueList.length} cards remaining`;
  } else {
    counter.innerText = `Due today: ${dueList.length} card${dueList.length !== 1 ? 's' : ''}`;
  }
}

// Fisher-Yates array shuffling helper
function shuffleArray(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function loadNextCard() {
  const cardBox = document.getElementById("flashcardBox");
  const srsPanel = document.getElementById("srsButtonPanel");
  const emptyBox = document.getElementById("emptySessionBox");

  // Ensure card state is unflipped
  cardBox.classList.remove("flipped");
  srsPanel.style.display = "none";

  if (dueList.length === 0) {
    // End of session
    cardBox.style.display = "none";
    srsPanel.style.display = "none";
    emptyBox.style.display = "block";
    document.getElementById("cardStatusDisplay").innerText = "Completed";
    return;
  }

  // Active Session continues
  cardBox.style.display = "block";
  emptyBox.style.display = "none";
  document.getElementById("cardStatusDisplay").innerText = sessionReviewAll ? "Full Review" : "Due Practice";

  // Pull first card from deck queue
  activeChar = dueList[0];

  // Update card elements
  document.getElementById("cardCharDisplay").innerText = `${activeChar.char_upper} ${activeChar.char_lower}`;
  document.getElementById("cardSoundDisplay").innerText = `${activeChar.name} (${activeChar.sound})`;
  document.getElementById("cardFamilyDisplay").innerText = `${activeChar.category} Classification`;

  const example = activeChar.examples?.full;
  if (example) {
    document.getElementById("cardExampleWord").innerText = example.word;
    document.getElementById("cardExampleTranslit").innerText = `(${example.transliteration})`;
    document.getElementById("cardExampleMeaning").innerText = example.meaning;
  } else {
    document.getElementById("cardExampleWord").innerText = "-";
    document.getElementById("cardExampleTranslit").innerText = "";
    document.getElementById("cardExampleMeaning").innerText = "";
  }
}

function initControls() {
  const cardBox = document.getElementById("flashcardBox");
  const srsPanel = document.getElementById("srsButtonPanel");

  // Toggle Flip Card click event
  cardBox.onclick = () => {
    cardBox.classList.toggle("flipped");
    const isFlipped = cardBox.classList.contains("flipped");
    
    // Display ratings panel only when card is flipped
    srsPanel.style.display = isFlipped ? "block" : "none";

    // Play character audio helper
    if (isFlipped && activeChar) {
      speakArmenian(activeChar.char_lower, activeChar.name);
    }
  };

  // Connect Spaced Repetition Buttons
  document.getElementById("srsAgain").onclick = (e) => handleSRSEvaluation(e, 1);
  document.getElementById("srsHard").onclick = (e) => handleSRSEvaluation(e, 3);
  document.getElementById("srsGood").onclick = (e) => handleSRSEvaluation(e, 4);
  document.getElementById("srsEasy").onclick = (e) => handleSRSEvaluation(e, 5);

  // Review All button callback
  document.getElementById("btnReviewAll").onclick = () => {
    sessionReviewAll = true;
    dueList = [...charactersData];
    shuffleArray(dueList);
    updateDueCounter();
    loadNextCard();
  };
}

// Record performance parameters using SM-2
function handleSRSEvaluation(event, quality) {
  event.stopPropagation(); // Prevent card from re-flipping!
  if (!activeChar) return;

  // Mark character visited
  localStorage.setItem(`visited_armenian_${activeChar.char_upper}`, "true");

  // Call progress SM-2 helper
  const updatedCard = updateSRSCard("Armenian", activeChar.char_upper, quality);

  // Notify scheduler interval details
  const days = updatedCard.interval;
  const daysMsg = days === 1 ? "tomorrow" : `in ${days} days`;
  showToast(`Scheduled: next review ${daysMsg}!`);

  // Remove card from active review queue
  dueList.shift();
  updateDueCounter();

  // Load next item
  loadNextCard();
}
