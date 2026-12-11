import { initHUD } from './hud.js';
initHUD();
import { changeThemes } from './themes.js';
changeThemes();
import { trail } from './mouseTrail.js';
trail();

function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const scramblers = document.querySelectorAll(".scrambler");
const hashes = ["█", "▓", "▒", "░"];

async function scrambleText(el, cycles = 5, delayMs = 60, glyphs = hashes) {
  const original = el.dataset.original;
  const runId = (Number(el.dataset.runId) || 0) + 1;
  el.dataset.runId = String(runId);
  for (let c = 0; c < cycles; c++) {
    if (Number(el.dataset.runId) !== runId) return;

    let scrambled = "";
    for (let i = 0; i < original.length; i++){
      scrambled += original[i] === " "
        ? " "
        : glyphs[Math.floor(Math.random() * glyphs.length)];
    }
    el.textContent = scrambled;
    await wait(delayMs);
  }
  if (Number(el.dataset.runId) === runId) {
    el.textContent = original;
  }

}

scramblers.forEach(scramble => {
  scramble.dataset.original = scramble.textContent;
  scramble.addEventListener('mouseenter', () => {
    scrambleText(scramble, 5, 60);
  });

  scramble.addEventListener('mouseleave', () => {
    scramble.dataset.runId = String((Number(scramble.dataset.runId) || 0) + 1);
    scramble.textContent = scramble.dataset.original;
  });
});

const title = document.getElementById('title');
let f = title.textContent;
title.dataset.original = "ABlueFroggo";
let isScrambling = false;
title.addEventListener('click', async () => {
  if (isScrambling) return;
  isScrambling = true;
  try {
    await scrambleText(title, 2, 60, ["a", "b", "c", "d", "e", "f"]);
  } finally {
    await wait(800);
    title.textContent = f;
    isScrambling = false;
  }
})

function extractHandle(raw){
  const afterColon = raw.includes(':') ? raw.split(':').slice(1).join(':') : raw;
  return afterColon.trim().replace(/^@+/, '');
}

const socialHandles = document.querySelectorAll(".social-handle");

async function copyText(text) {
  if (navigator.clipboard && window.isSecureContext) {
    await navigator.clipboard.writeText(text);
    return;
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.setAttribute('readonly', '');
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  document.execCommand('copy');
  document.body.removeChild(ta);
}

socialHandles.forEach(handle => {
  handle.dataset.original = handle.textContent;
  handle.addEventListener('click', async () => {
    const text = handle.dataset.copy || extractHandle(handle.dataset.original);
    try {
      await copyText(text);
      handle.textContent = "Copied! :D";
      await wait(800);
      handle.textContent = handle.dataset.original;
    } catch (err) {
      console.error('copy failed', err);
    }
  });
});


const quoteArr = [
  "Each random passerby is living a life as vivid and complex as your own. -Koenig, Dictionary of Obscure Sorrows", 
  "Are you afraid of the good you might do? -Victor Hugo, Les Miserables",
  "Talent is important, but how one develops and nurtures it is even more so. -Terence Tao"
];
const quote = document.getElementById("quote");
const randIdx = Math.floor(Math.random() * quoteArr.length);
if (quote){
  quote.textContent = quoteArr[randIdx];
}
