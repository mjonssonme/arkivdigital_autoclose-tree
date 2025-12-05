// Popup script for ArkivDigital Auto-Close

const toggle = document.getElementById('autoCloseToggle');
const description = document.getElementById('description');
const modeText = document.getElementById('modeText');

const descriptions = {
  on: 'Tree closes automatically. Hold <strong>Option/Alt</strong> to keep it open.',
  off: 'Tree stays open by default. Hold <strong>Option/Alt</strong> to close it.'
};

const modeTexts = {
  on: 'Auto-close ON',
  off: 'Auto-close OFF'
};

function updateUI(autoCloseOn) {
  toggle.checked = autoCloseOn;
  description.innerHTML = autoCloseOn ? descriptions.on : descriptions.off;
  modeText.textContent = autoCloseOn ? modeTexts.on : modeTexts.off;
}

// Load saved state
chrome.storage.sync.get({ autoCloseOn: true }, (result) => {
  updateUI(result.autoCloseOn);
});

// Save state on toggle
toggle.addEventListener('change', () => {
  const autoCloseOn = toggle.checked;
  chrome.storage.sync.set({ autoCloseOn }, () => {
    updateUI(autoCloseOn);
  });
});
