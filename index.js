const options = {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
};
const formatter = new Intl.DateTimeFormat('en-US', options);


function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const darkModeButton = document.getElementById('darkMode');
const html = document.documentElement;

const img = document.getElementById('modeImage');

const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
if (savedTheme == 'dark') {
  img.src = ('assets/images/day.png')
}

darkModeButton.addEventListener('click', () => {

  const currentTheme = html.getAttribute('data-theme');

  if (currentTheme == 'dark') {
    html.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    img.src = ('assets/images/night.png');
  }else if (currentTheme == 'light') {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    img.src = ('assets/images/day.png');
  }

})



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

title = document.getElementById('title');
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

const sessionStart = Number(sessionStorage.getItem('session_start') || Date.now());

function formatUptime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  const pad = (n) => String(n).padStart(2, '0');
  return hours > 0
    ? `${hours}:${pad(minutes)}:${pad(seconds)}`
    : `${pad(minutes)}:${pad(seconds)}`;
}

const coordsDisp = document.getElementById('coordisp');

let lastX = 0;
let lastY = 0;

function statusRender() {
  const offset = new Date().getTimezoneOffset();
  const formattedTime = formatter.format(new Date());
  const uptime = formatUptime(Date.now() - sessionStart);

  coordsDisp.textContent =
    `session uptime: ${uptime}\n` +
    `cursor: (${lastX}, ${lastY}) my time: ${formattedTime} (Thats ${offset - 300} off your time <3)`

}

document.addEventListener('mousemove', (event) => {
  lastX = event.clientX;
  lastY = event.clientY;
  statusRender();
});

statusRender();
setInterval(statusRender, 1000);

const socialHandles = document.querySelectorAll(".social-handle");

async function copyText(text) {
  const type = "text/plain"
  const clipboardItemData = {
    [type]: text,
  };
  const clipboardItem = new ClipboardItem(clipboardItemData);
  await navigator.clipboard.write([clipboardItem]);
}

socialHandles.forEach(handle => {
  handle.dataset.original = handle.textContent;
  handle.addEventListener('click', async () => {
    try {
      copyText(handle.textContent);
      handle.textContent = "Copied! :D";
      await wait(800);
      handle.textContent = handle.dataset.original;
    } catch (err) {}
  });
});
