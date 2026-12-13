export function jumpingFrog() {
  const frog = document.getElementById("jumping-frog");
  if (!frog) return;

  frog.style.position = 'absolute';

  frog.addEventListener("click", () => {
    const maxTop = Math.max(0, window.innerHeight - frog.offsetHeight);
    const maxLeft = Math.max(0, window.innerWidth - frog.offsetWidth);
    frog.style.top = `${Math.random() * maxTop}px`;
    frog.style.left = `${Math.random() * maxLeft}px`;
  });
}
jumpingFrog();
