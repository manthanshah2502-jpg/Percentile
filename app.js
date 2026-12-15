const form = document.getElementById('jeeForm');
const status = document.getElementById('status');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const year = document.getElementById('year').value;
  const date = document.getElementById('date').value;
  const month = document.getElementById('month').value;
  const session = document.getElementById('session').value;
  const shift = document.getElementById('shift').value;
  const marks = document.getElementById('marks').value;

  if (!date || Number(date) < 1 || Number(date) > 31 || marks === '' || Number(marks) < 0 || Number(marks) > 300) {
    status.textContent = 'Please enter a valid date and marks between 0 and 300.';
    return;
  }

  const prompt = `Estimate my JEE Main percentile and corresponding All India Rank for this exact paper: ${date} ${month} ${year}, ${session}, ${shift}. I scored ${marks}/300. Use the paper-specific difficulty and credible shift-wise marks-versus-percentile trends, not a generic estimate. Give your best single percentile estimate, a reasonable uncertainty range, and estimated AIR. Explain briefly. Clearly label it as an estimate, not an official result. If reliable data is limited, say so rather than inventing precision.`;

  const chatUrl = 'https://chatgpt.com/?q=' + encodeURIComponent(prompt);
  window.location.href = chatUrl;
});

let installPrompt;
const installButton = document.getElementById('install');
window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});
installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  installPrompt.prompt();
  await installPrompt.userChoice;
  installPrompt = null;
  installButton.hidden = true;
});

if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
}
