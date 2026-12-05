function wait(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

const darkModeButton = document.getElementById('darkMode');
const html = document.documentElement;

const img = document.getElementById('modeImage');

const savedTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', savedTheme);
if (savedTheme == 'dark') {
  img.src = ('assets/day.png')
}

darkModeButton.addEventListener('click', () => {

  const currentTheme = html.getAttribute('data-theme');

  if (currentTheme == 'dark') {
    html.setAttribute('data-theme', 'light');
    localStorage.setItem('theme', 'light');
    img.src = ('assets/night.png');
  }else if (currentTheme == 'light') {
    html.setAttribute('data-theme', 'dark');
    localStorage.setItem('theme', 'dark');
    img.src = ('assets/day.png');
  }

})



const navlinks = document.querySelectorAll(".nav-link");
const glyphs = ["█", "▓", "▒", "░"];

async function scrambleText(el, cycles = 5, delayMs = 60) {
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

navlinks.forEach(link => {
  link.dataset.original = link.textContent;
  link.addEventListener('mouseenter', () => {
    scrambleText(link, 5, 60);
  });

  link.addEventListener('mouseleave', () => {
    link.dataset.runId = String((Number(link.dataset.runId) || 0) + 1);
    link.textContent = link.dataset.original;
  });
});
