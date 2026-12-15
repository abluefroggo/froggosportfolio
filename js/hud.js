import { settingState } from './state.js'
import { getFroggoCount } from './jumpingfrog.js'

const options = {
  timeZone: 'America/New_York',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
  hour12: false
};
const formatter = new Intl.DateTimeFormat('en-US', options);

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
export function initHUD() {
  let clicks = 0;
  document.addEventListener("click", () => {
    clicks++;
    statusRender();
  });
  const coordsDisp = document.getElementById('coordisp');
  if (!coordsDisp) return;
  let lastX = 0;
  let lastY = 0;
  let lcx = 0;
  let lcy = 0;

  function statusRender() {
    const offset = new Date().getTimezoneOffset();
    const formattedTime = formatter.format(new Date());
    const uptime = formatUptime(Date.now() - sessionStart);
    let out = ``
    if(settingState.cursorHUD){
      out += `cursor: (${lastX}, ${lastY})`
    }
    if(settingState.clicksHUD){
      out += ` clicks: ${clicks}`;
    }
    if (settingState.jumpingfroggo) {
      out += ` froggo clicks: ${getFroggoCount()}`
    }
    out += "\n"
      if(settingState.uptime){
      out += `session uptime: ${uptime}`;
    }
    if(settingState.mytime){
      out += ` my time: ${formattedTime} (Thats ${offset - 300} off your time <3)`;
    }
    coordsDisp.textContent = out;
  }

  document.addEventListener('mousemove', (event) => {
    lastX = event.clientX;
    lastY = event.clientY;
    statusRender();
  });
  document.addEventListener('mousedown', (event) => {
    lcx = event.clientX;
    lcy = event.clientY;
  });
  statusRender();
  setInterval(statusRender, 1000);
}
