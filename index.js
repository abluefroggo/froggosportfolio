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
