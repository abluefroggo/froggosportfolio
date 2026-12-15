export function ripple() {
  const canvas = document.getElementById("canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "white";
  ctx.lineWidth = 1.5;

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  const circles = [];
  const maxCircles = 3;

  function drawCircle() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const currentTime = performance.now();

    for(let i = circles.length - 1; i >= 0; i--){
      const circle = circles[i];

      const elapsed = currentTime - circle.startTime;
      const t = Math.min(elapsed / circle.duration, 1);

      circle.radius = circle.maxRadius * (1 - Math.pow(1 - t, 3));

      ctx.beginPath();
      ctx.arc(circle.x, circle.y, circle.radius, 0, Math.PI * 2);
      ctx.strokeStyle = "white";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      if (t >= 1){
        circles.splice(i, 1);
      }
    }
    requestAnimationFrame(drawCircle);
  } 

  window.addEventListener("mousedown", (event) => {
    console.log("Circles: ", circles.length);
    if (circles.length + 3 >= maxCircles){
      circles.shift();
    }
    const radii = [40, 60, 80];
    const durations = [3500, 3000, 2500];
    for(let i = 0; i < 3; i++){
      circles.push({
        x: event.clientX,
        y: event.clientY,
        radius: 0,
        maxRadius: radii[i],
        startTime: performance.now(),
        duration: durations[i],
      });
    }
  });

  drawCircle();

}
