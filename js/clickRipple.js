export function ripple() {

  const canvas = document.getElementById("canvas1");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return () => {}

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;
  let animationFrameId = null;

  const circles = [];
  const maxCircles = 18;

  const waves = [
    { delay: 0, maxRadius: 110, duration: 2400, peakAlpha: 0.75, width: 1.75 },
    {
      delay: 140, maxRadius: 85, duration: 1950, peakAlpha: 0.5, width: 1.25
    },
    { delay: 280, maxRadius: 65, duration: 1750, peakAlpha: 0.3, width:  1.0},
  ]

  const easeOutQuint = (t) => 1 - Math.pow(1 - t, 5);

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;

    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function spawnRipple(x, y, now) {
    for (const cfg of waves) {
      if (circles.length >= maxCircles) {
        circles.shift();
      }
      circles.push({
        x,
        y,
        startTime: now + cfg.delay,
        duration: cfg.duration,
        maxRadius: cfg.maxRadius,
        peakAlpha: cfg.peakAlpha,
        baseWidth: cfg.width,
      });
    }
  }
  function handleMouseDown(event) {
    spawnRipple(event.clientX, event.clientY, performance.now());
  }

  function drawCircle(now) {
    ctx.clearRect(0, 0, w, h);

    for(let i = circles.length - 1; i >= 0; i--){
      const circle = circles[i];
      if (now < circle.startTime) continue;

      const elapsed = now - circle.startTime;
      const rawt = Math.min(elapsed / circle.duration, 1);
      const eased = easeOutQuint(rawt);

      const fadeIn = Math.min(rawt / 0.12, 1);
      const fadeOut = Math.pow(1 - rawt, 1.6);
      const alpha = circle.peakAlpha * fadeIn * fadeOut

      const radius = circle.maxRadius * eased;
      const lineWidth = Math.max(0.4, circle.baseWidth * (1 - rawt * 0.6));

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = "rgba(255, 255, 255, 0.95)";
      ctx.lineWidth = lineWidth;
      ctx.beginPath();
      ctx.arc(circle.x, circle.y, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      if (rawt >= 1){
        circles.splice(i, 1);
      }
    }
    animationFrameId = requestAnimationFrame(drawCircle);
  }

  window.addEventListener("mousedown", handleMouseDown);

  animationFrameId = requestAnimationFrame(drawCircle);

  return () => {
    window.removeEventListener("resize", resizeCanvas);
    window.removeEventListener("mousedown", handleMouseDown);
    if (animationFrameId != null) {
      cancelAnimationFrame(animationFrameId);
    }
  }

}
