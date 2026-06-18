const tabs = document.querySelectorAll('.nav-item');
const screens = document.querySelectorAll('.screen');
const modeToggle = document.querySelector('#mode-toggle');
const modeOptions = document.querySelector('#mode-options');
const startButton = document.querySelector('#start-button');
const clientCount = document.querySelector('#client-count');
const streamId = document.querySelector('#stream-id');
const streamPassword = document.querySelector('#stream-password');
const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789';

function showScreen(targetId) {
  screens.forEach((screen) => screen.classList.toggle('active', screen.id === targetId));
  tabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.target === targetId && tab.id !== 'exit-tab'));
}

function randomToken(length, numbersOnly = false) {
  const source = numbersOnly ? '0123456789' : alphabet;
  return Array.from({ length }, () => source[Math.floor(Math.random() * source.length)]).join('');
}

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    if (tab.id === 'exit-tab') {
      startButton.classList.remove('streaming');
      startButton.innerHTML = '<span>▶</span> Start stream';
      clientCount.textContent = '0';
    }
    showScreen(tab.dataset.target);
  });
});

modeToggle.addEventListener('click', () => {
  const isHidden = modeOptions.hidden;
  modeOptions.hidden = !isHidden;
  modeToggle.setAttribute('aria-expanded', String(isHidden));
});

startButton.addEventListener('click', () => {
  const isStreaming = startButton.classList.toggle('streaming');
  startButton.innerHTML = isStreaming ? '<span>■</span> Stop stream' : '<span>▶</span> Start stream';
  clientCount.textContent = isStreaming ? '1' : '0';
});

document.querySelector('#refresh-id').addEventListener('click', () => {
  streamId.textContent = randomToken(8, true);
});

document.querySelector('#refresh-password').addEventListener('click', () => {
  streamPassword.textContent = randomToken(6);
});


if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js');
  });
}
