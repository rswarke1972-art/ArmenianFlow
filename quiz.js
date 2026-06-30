// ===== ARMENIANFLOW MULTIPLE-CHOICE QUIZ CONTROLLER =====

let charactersData = [];
let vocabularyData = [];

// Session variables
let quizQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let hasAnswered = false;

document.addEventListener("DOMContentLoaded", async () => {
  // Load database
  const db = await fetchDatabase();
  if (!db || !db.characters || !db.vocabulary) {
    console.error("Failed to load quiz databases");
    return;
  }

  charactersData = db.characters;
  vocabularyData = db.vocabulary;

  // Setup control buttons
  document.getElementById("btnQuizNext").onclick = handleNextQuestion;
  document.getElementById("btnQuizRestart").onclick = startQuizSession;

  // Start initial session
  startQuizSession();
});

// Build 10 random questions of mixed types
function startQuizSession() {
  quizQuestions = [];
  currentQuestionIndex = 0;
  score = 0;
  hasAnswered = false;

  document.getElementById("quizActiveBox").style.display = "block";
  document.getElementById("quizResultBox").style.display = "none";

  // Build quiz deck (10 questions)
  for (let i = 0; i < 10; i++) {
    quizQuestions.push(generateRandomQuestion());
  }

  // Load first question
  renderQuestion();
}

function generateRandomQuestion() {
  // 4 Question categories:
  // 0: Armenian Letter -> Transliteration Sound
  // 1: Transliteration Sound -> Armenian Letter
  // 2: Armenian Vocab -> English Meaning
  // 3: English Meaning -> Armenian Vocab
  const qType = Math.floor(Math.random() * 4);

  let targetItem, questionText, questionLabel, correctOption, options = [], textToSpeak = "", soundToSpeak = "";

  if (qType === 0 && charactersData.length > 0) {
    // Syllable -> Sound
    targetItem = getRandomArrayElement(charactersData);
    questionText = targetItem.char_upper;
    questionLabel = "Identify this Armenian letter:";
    correctOption = targetItem.sound;
    textToSpeak = targetItem.char_lower;
    soundToSpeak = targetItem.sound;

    // Get distractors
    const distractors = charactersData
      .filter(c => c.sound !== correctOption)
      .map(c => c.sound);
    options = getShuffledOptions(correctOption, distractors);

  } else if (qType === 1 && charactersData.length > 0) {
    // Sound -> Syllable
    targetItem = getRandomArrayElement(charactersData);
    questionText = `"${targetItem.sound}"`;
    questionLabel = "Which letter makes this sound?";
    correctOption = targetItem.char_upper;
    textToSpeak = targetItem.char_lower;
    soundToSpeak = targetItem.sound;

    const distractors = charactersData
      .filter(c => c.char_upper !== correctOption)
      .map(c => c.char_upper);
    options = getShuffledOptions(correctOption, distractors);

  } else if (qType === 2 && vocabularyData.length > 0) {
    // Vocab -> Meaning
    targetItem = getRandomArrayElement(vocabularyData);
    questionText = targetItem.word;
    questionLabel = "What is the meaning of this word?";
    correctOption = targetItem.meaning;
    textToSpeak = targetItem.word;
    soundToSpeak = targetItem.sound;

    const distractors = vocabularyData
      .filter(v => v.meaning !== correctOption)
      .map(v => v.meaning);
    options = getShuffledOptions(correctOption, distractors);

  } else {
    // Meaning -> Vocab (fallback to this if qType is 3 or other databases are empty)
    targetItem = getRandomArrayElement(vocabularyData.length > 0 ? vocabularyData : charactersData);
    if (targetItem.word) {
      // Vocabulary
      questionText = `"${targetItem.meaning}"`;
      questionLabel = "Select the correct Armenian word:";
      correctOption = targetItem.word;
      textToSpeak = targetItem.word;
      soundToSpeak = targetItem.sound;

      const distractors = vocabularyData
        .filter(v => v.word !== correctOption)
        .map(v => v.word);
      options = getShuffledOptions(correctOption, distractors);
    } else {
      // Character (fallback)
      questionText = `"${targetItem.examples.full.meaning}"`;
      questionLabel = "Select the correct Armenian word:";
      correctOption = targetItem.examples.full.word;
      textToSpeak = targetItem.examples.full.word;
      soundToSpeak = targetItem.examples.full.transliteration;

      const distractors = charactersData
        .map(c => c.examples.full.word)
        .filter(w => w !== correctOption);
      options = getShuffledOptions(correctOption, distractors);
    }
  }

  return {
    type: qType,
    label: questionLabel,
    text: questionText,
    correct: correctOption,
    options: options,
    audioText: textToSpeak,
    audioSound: soundToSpeak
  };
}

function getRandomArrayElement(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Generate options list with 1 correct and 3 random distractors
function getShuffledOptions(correct, distractors) {
  const uniqueDistractors = [...new Set(distractors)];
  
  const chosen = [];
  while (chosen.length < 3 && uniqueDistractors.length > 0) {
    const idx = Math.floor(Math.random() * uniqueDistractors.length);
    chosen.push(uniqueDistractors.splice(idx, 1)[0]);
  }

  const list = [correct, ...chosen];
  
  // Shuffle list using Fisher-Yates
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }

  return list;
}

function renderQuestion() {
  hasAnswered = false;
  
  const q = quizQuestions[currentQuestionIndex];
  
  // Update progress numbers
  document.getElementById("questionNumDisplay").innerText = `Question ${currentQuestionIndex + 1} of 10`;
  document.getElementById("scoreDisplay").innerText = `Score: ${score}`;
  
  const progressPct = ((currentQuestionIndex + 1) / 10) * 100;
  document.getElementById("quizProgressBarFill").style.width = `${progressPct}%`;
  
  // Hide next button initially
  document.getElementById("btnQuizNext").style.display = "none";

  // Render question text details
  document.getElementById("questionTypeLabel").innerText = q.label;
  
  const qTextDiv = document.getElementById("questionText");
  qTextDiv.innerText = q.text;

  // Format fonts: Use Noto Sans Armenian font for raw script questions
  const isArmenianText = q.type === 0 || q.type === 2;
  if (isArmenianText) {
    qTextDiv.className = "quiz-question-symbol arm-text";
    qTextDiv.style.fontSize = q.text.length > 5 ? "36px" : "72px";
  } else {
    qTextDiv.className = "quiz-question-symbol";
    qTextDiv.style.fontSize = q.text.length > 15 ? "24px" : "36px";
  }

  // Handle vocal speak button
  const speakBtn = document.getElementById("btnQuizSpeakQuestion");
  if (q.audioText && (q.type === 0 || q.type === 2)) {
    speakBtn.style.display = "inline-flex";
    speakBtn.onclick = () => speakArmenian(q.audioText, q.audioSound);
    // Auto speak the target to prompt the user
    speakArmenian(q.audioText, q.audioSound);
  } else {
    speakBtn.style.display = "none";
  }

  // Render Options
  const grid = document.getElementById("quizOptionsGrid");
  grid.innerHTML = "";

  q.options.forEach(opt => {
    const btn = document.createElement("button");
    btn.className = "btn quiz-option-btn";
    
    // If option content is Armenian text, mark the class
    const isOptionArm = q.type === 1 || q.type === 3;
    if (isOptionArm) {
      btn.classList.add("arm-text");
    }
    
    btn.innerText = opt;

    btn.onclick = () => evaluateChoice(btn, opt, q.correct);
    grid.appendChild(btn);
  });
}

function evaluateChoice(buttonElement, selectedVal, correctVal) {
  if (hasAnswered) return;
  hasAnswered = true;

  const isCorrect = selectedVal === correctVal;
  const q = quizQuestions[currentQuestionIndex];

  if (isCorrect) {
    buttonElement.classList.add("correct");
    score++;
    document.getElementById("scoreDisplay").innerText = `Score: ${score}`;
    playSynthTone(true);
    
    // Save word mastery if it was a vocabulary question
    if (q.type === 2 || q.type === 3) {
      const vocabWord = q.type === 2 ? q.text : q.correct;
      updateWordMastery("Armenian", vocabWord, "correct");
    }
  } else {
    buttonElement.classList.add("incorrect");
    playSynthTone(false);

    // Highlight correct option button
    const optionsButtons = document.querySelectorAll(".quiz-option-btn");
    optionsButtons.forEach(btn => {
      if (btn.innerText === correctVal) {
        btn.classList.add("correct");
      }
    });

    if (q.type === 2 || q.type === 3) {
      const vocabWord = q.type === 2 ? q.text : q.correct;
      updateWordMastery("Armenian", vocabWord, "incorrect");
    }
  }

  // Pronounce correct answer as auditory feedback
  if (q.audioText) {
    speakArmenian(q.audioText, q.audioSound);
  }

  // Show navigation button
  const nextBtn = document.getElementById("btnQuizNext");
  if (currentQuestionIndex === 9) {
    nextBtn.innerText = "Finish Quiz 🎉";
  } else {
    nextBtn.innerText = "Next Question →";
  }
  nextBtn.style.display = "block";
}

function handleNextQuestion() {
  if (currentQuestionIndex < 9) {
    currentQuestionIndex++;
    renderQuestion();
  } else {
    finishQuizSession();
  }
}

function finishQuizSession() {
  document.getElementById("quizActiveBox").style.display = "none";
  document.getElementById("quizResultBox").style.display = "block";

  // Score display details
  document.getElementById("resultScoreText").innerText = `You scored ${score} out of 10 questions correctly.`;

  // Customize result decorations
  const emoji = document.getElementById("resultEmoji");
  const title = document.getElementById("resultTitle");
  if (score >= 8) {
    emoji.innerText = "🏆";
    title.innerText = "Incredible Job!";
  } else if (score >= 5) {
    emoji.innerText = "🎉";
    title.innerText = "Well Done!";
  } else {
    emoji.innerText = "💪";
    title.innerText = "Keep Practicing!";
  }

  // Manage high scores
  let highScore = parseInt(localStorage.getItem("quiz_high_score")) || 0;
  if (score > highScore) {
    highScore = score;
    localStorage.setItem("quiz_high_score", score);
    showToast("🔥 New Personal High Score!");
  }

  document.getElementById("quizHighScoreDisplay").innerText = `${highScore} / 10`;

  // Save quiz completion metrics
  const takenCount = parseInt(localStorage.getItem("quizzes_taken")) || 0;
  localStorage.setItem("quizzes_taken", takenCount + 1);

  // Recheck unlocks
  checkAndUnlockBadges();
}

// Simple Web Audio API tone generator to provide premium micro-interactions
function playSynthTone(isSuccess) {
  try {
    const context = new (window.AudioContext || window.webkitAudioContext)();
    const osc = context.createOscillator();
    const gain = context.createGain();
    
    osc.connect(gain);
    gain.connect(context.destination);
    
    gain.gain.setValueAtTime(0, context.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, context.currentTime + 0.05);
    
    if (isSuccess) {
      // Pleasant double bell beep
      osc.type = "triangle";
      osc.frequency.setValueAtTime(659.25, context.currentTime); // E5
      osc.frequency.setValueAtTime(880.00, context.currentTime + 0.1); // A5
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.45);
      osc.start(context.currentTime);
      osc.stop(context.currentTime + 0.45);
    } else {
      // Soft buzz crash
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220.00, context.currentTime); // A3
      osc.frequency.linearRampToValueAtTime(110.00, context.currentTime + 0.2); // slide down
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.35);
      osc.start(context.currentTime);
      osc.stop(context.currentTime + 0.35);
    }
  } catch (e) {
    // Sound synthesis failure is fine, ignore safely
  }
}
