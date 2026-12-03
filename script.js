'use strict';

const downloadBtn = document.getElementById('downloadBtn');
const statusText = document.getElementById('statusText');
const modal = document.getElementById('infoPopup');
const instructions = document.getElementById('instructionBtn');
let downloadUrl;
try {
  const parsed = new URL(window.DOWNLOAD_URL);
  if (parsed.protocol === 'https:') downloadUrl = parsed.href;
} catch (_) {
  // The download remains disabled until a valid HTTPS URL is configured.
}

document.querySelector('.progress-container').hidden = true;
document.getElementById('downloadContainer').classList.add('show');
document.getElementById('instructionContainer').classList.add('show');
downloadBtn.disabled = !downloadUrl;
statusText.textContent = downloadUrl ? 'Ready to download' : 'Download link not configured';
downloadBtn.addEventListener('click', () => {
  if (downloadUrl) window.open(downloadUrl, '_blank', 'noopener,noreferrer');
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
  instructions.focus();
}
instructions.addEventListener('click', () => {
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
  modal.querySelector('.modal-close-btn').focus();
});
modal.addEventListener('click', (event) => {
  if (event.target === modal) closeModal();
});
document.addEventListener('keydown', (event) => {
  if (!modal.classList.contains('active')) return;
  if (event.key === 'Escape') closeModal();
  if (event.key === 'Tab') {
    event.preventDefault();
    modal.querySelector('.modal-close-btn').focus();
  }
});
