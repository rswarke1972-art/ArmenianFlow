// ===== ARMENIANFLOW GLOBAL CONFIG & DATABASE LOADER =====

// Global Database Cache
let armenianDb = null;

// Fetch Database Helper
async function fetchDatabase() {
  if (armenianDb) return armenianDb;
  
  try {
    const response = await fetch("./data/armenian.json");
    if (!response.ok) {
      throw new Error(`Failed to fetch database: ${response.statusText}`);
    }
    armenianDb = await response.json();
    return armenianDb;
  } catch (error) {
    console.error("Error loading Armenian database:", error);
    // Return empty structures to avoid crash
    return { language: "Armenian", characters: [], vocabulary: [], sentences: [], stories: {} };
  }
}

// Text-to-Speech Engine with English Phonetic Fallback
function speakArmenian(text, phonetic) {
  if (!("speechSynthesis" in window)) {
    console.warn("Speech synthesis not supported in this browser");
    return;
  }

  // Cancel any active speech
  window.speechSynthesis.cancel();

  // Query voices
  let voices = window.speechSynthesis.getVoices();
  
  // Find Armenian voice (hy or hy-AM)
  let voice = voices.find(v => v.lang.toLowerCase().startsWith("hy"));
  let utterance;

  if (voice) {
    // Native Armenian voice found
    utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voice.lang;
    utterance.voice = voice;
  } else {
    // Fallback to English phonetic pronunciation (e.g. "Ayb" or "barev")
    // Clean phonetic to avoid punctuation speech issues
    const cleanPhonetic = (phonetic || text)
      .replace(/՛/g, "")
      .replace(/՞/g, "")
      .replace(/՜/g, "")
      .replace(/։/g, "")
      .replace(/՝/g, "");
    
    utterance = new SpeechSynthesisUtterance(cleanPhonetic);
    utterance.lang = "en-US";
    
    // Choose high quality English voice if available
    let enVoice = voices.find(v => v.lang.toLowerCase() === "en-us" && v.name.toLowerCase().includes("natural")) ||
                 voices.find(v => v.lang.toLowerCase().startsWith("en"));
    if (enVoice) {
      utterance.voice = enVoice;
    }
  }

  // Slow down slightly for learning clarity
  utterance.rate = 0.85;
  utterance.pitch = 1.0;

  window.speechSynthesis.speak(utterance);
}

// Ensure voices are loaded for SpeechSynthesis
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

// Register PWA Service Worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js")
      .then(reg => console.log("[SW] Service Worker registered successfully!", reg))
      .catch(err => console.log("[SW] Service Worker registration failed:", err));
  });
}
