const address = 'taby.ripdead.de5.net';
const toast = document.getElementById('toast');

function showToast(message) {
  toast.textContent = message;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyAddress() {
  try {
    await navigator.clipboard.writeText(address);
    showToast('Server address copied!');
  } catch {
    showToast(address);
  }
}

document.getElementById('copy-address').addEventListener('click', copyAddress);
document.getElementById('copy-join').addEventListener('click', copyAddress);
