

export function changeThemes() {
  const html = document.documentElement;
  const img = document.getElementById('modeImage');

  const savedTheme = localStorage.getItem('theme') || 'light';
  html.setAttribute('data-theme', savedTheme);
  if (img) {
    img.src = savedTheme === 'dark'
      ? 'assets/images/day.png'
      : 'assets/images/night.png'
  }

  const darkModeButton = document.getElementById('darkMode');
  if (!darkModeButton) return;

  darkModeButton.addEventListener('click', () => {

    const currentTheme = html.getAttribute('data-theme');

    if (currentTheme == 'dark') {
      html.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
      if (img) img.src = ('assets/images/night.png');
    } else if (currentTheme == 'light') {
      html.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
      if (img) img.src = ('assets/images/day.png');
    }

  })
}
