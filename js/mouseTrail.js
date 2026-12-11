export function trail() {
  let lastX = null;
  let lastY = null;

  const spacing = 5;

  const canvas = document.getElementById("canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function lerp(a, b, t){
    return a + (b - a) * t;
  }
  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const circles = [];
  const maxCircles = 50;

  function createCircle(x, y, r, c) {
    circles.push({ x, y, r, c });
    if (circles.length > maxCircles) {
      circles.shift();
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = 0; i < circles.length; i++){
      const circle = circles[i];

      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.r, 0, Math.PI * 2);
      ctx.fillStyle = circle.c;
      ctx.globalAlpha = ((i + 1) / circles.length) * 0.5;
      ctx.fill();

      circle.r += 0.25;
      if (circle.r > 18) {
        circles.splice(i, 1);
        i--;
      }
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame(draw);
  }

  window.addEventListener("mousemove", (event) => {
    const mouseX = event.clientX;
    const mouseY = event.clientY;

    if (lastX === null){
      lastX = mouseX;
      lastY = mouseY;
      return;
    }

    const dx = mouseX - lastX;
    const dy = mouseY - lastY;

    const distance = Math.sqrt(dx * dx + dy * dy);
    const steps = Math.ceil(distance / spacing);

    for (let i = 1; i <= steps; i++){
      const t = i / steps;

      const x = lerp(lastX, mouseX, t);
      const y = lerp(lastY, mouseY, t);

      createCircle(x, y, 3, "black");
    }
    lastX = mouseX;
    lastY = mouseY

 
  })
  draw();
}
