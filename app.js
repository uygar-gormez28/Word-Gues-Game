// HTML'den gerekli elementleri seç
const inputs = document.querySelector(".word");
const hintTag = document.querySelector(".hint span");
const guessLEft = document.querySelector(".guess span");
const mistakesTag = document.querySelector(".wrong span");
const resetBtn = document.querySelector(".reset-btn");
const hintBtn = document.querySelector(".showHint-btn");
const hintElement = document.querySelector(".hint");
const typeInput = document.querySelector(".type-input");

// Oyun değişkenlerini başlatma/tanımlama
let word;
let incorrectLetters = [];
let correctLetters = [];
let maxGuesses;

// Oyun başlatma fonksiyonu
const startGame = () => {
  alert("Oyuna başlıyorsun bir kelime tahmin et");
  hintElement.style.display = "none";
  hintElement.style.opacity = "0";

  const ranWord = wordList[Math.floor(Math.random() * wordList.length)];
  word = ranWord.word;
  maxGuesses = word.length >= 5 ? 8 : 6;
  incorrectLetters = [];
  correctLetters = [];
  hintTag.innerText = ranWord.hint;

  guessLEft.innerText = maxGuesses;
  mistakesTag.innerText = incorrectLetters.length;

  inputs.innerHTML = "";
  for (let i = 0; i < word.length; i++) {
    const input = document.createElement("input");
    input.type = "text";
    input.disabled = true;
    inputs.appendChild(input);
  }
};

// Kullanıcı girişini işleyip, oyun istatistiklerini güncelleyen fonksiyon
const handleInput = (e) => {
  const key = e.target.value.toLowerCase();
  if (key.match(/^[a-z]+$/) && !incorrectLetters.includes(key) && !correctLetters.includes(key)) {
    if (word.includes(key)) {
      for (let i = 0; i < word.length; i++) {
        if (word[i] === key) {
          inputs.querySelectorAll("input")[i].value = key;
          correctLetters.push(key);
        }
      }
    } else {
      maxGuesses--;
      incorrectLetters.push(key);
    }
  }

  guessLEft.innerText = maxGuesses;
  mistakesTag.innerText = incorrectLetters.length;

  if (correctLetters.length === word.length) {
    alert(`Tebrikler, kelimeyi buldunuz: ${word.toUpperCase()}`);
    startGame();
  } else if (maxGuesses < 1) {
    alert(`Oyun bitti, doğru kelime ${word.toUpperCase()}`);
    for (let i = 0; i < word.length; i++) {
      inputs.querySelectorAll("input")[i].value = word[i];
    }
  }

  typeInput.value = "";
};

// İpucu fonksiyonunu gösterme
const showHintElement = () => {
  hintElement.style.display = "block";
  hintElement.style.opacity = "1";
};

// Eventleri tetikleme
resetBtn.addEventListener("click", startGame);
hintBtn.addEventListener("click", showHintElement);
typeInput.addEventListener("input", handleInput);
inputs.addEventListener("click", () => typeInput.focus());
document.addEventListener("keydown", () => typeInput.focus());

// Yeni oyunu başlatma
startGame();
