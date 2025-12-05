// ArkivDigital Auto-Close Extension v1.5.0
// Automatically double-clicks the teal resizer after "Skapa person" / "Create person" is clicked
// Behavior depends on toggle setting:
//   ON (default): Auto-closes unless Alt is held
//   OFF: Only closes when Alt is held

(function() {
  'use strict';

  let autoCloseOn = true; // Default: auto-close enabled

  // Load setting from storage
  chrome.storage.sync.get({ autoCloseOn: true }, (result) => {
    autoCloseOn = result.autoCloseOn;
  });

  // Listen for setting changes
  chrome.storage.onChanged.addListener((changes) => {
    if (changes.autoCloseOn) {
      autoCloseOn = changes.autoCloseOn.newValue;
    }
  });

  // Find the teal resizer in the top-right corner
  function findTealCloseIcon() {
    const el = document.querySelector('div.resizer.topRight');
    if (!el) return null;
    
    // Verify element is visible
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;
    
    return el;
  }

  // Simulate a double-click on an element
  function doubleClick(element) {
    if (!element) return false;

    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;

    const eventOptions = {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: x,
      clientY: y,
    };

    element.dispatchEvent(new MouseEvent('dblclick', eventOptions));
    return true;
  }

  // Check if an element is a "Skapa person" / "Create person" button
  function isSkapaPersonButton(element) {
    if (!element) return false;
    
    const text = element.textContent?.trim().toLowerCase() || '';
    const isCorrectText = text.includes('skapa person') || text.includes('create person');
    
    if (!isCorrectText) return false;
    
    // Top button: <div role="button" class="adt-create-person-header-button">
    if (element.getAttribute('role') === 'button' && 
        element.classList.contains('adt-create-person-header-button')) {
      return true;
    }
    
    // Bottom button: <button class="adt-button-new adt-black-button">
    if (element.tagName === 'BUTTON' && 
        element.classList.contains('adt-button-new') && 
        element.classList.contains('adt-black-button')) {
      return true;
    }
    
    return false;
  }

  // Find Skapa person button from click target (walking up DOM tree)
  function findSkapaPersonButton(target) {
    let current = target;
    
    while (current && current !== document.body) {
      if (isSkapaPersonButton(current)) {
        return current;
      }
      current = current.parentElement;
    }
    
    return null;
  }

  // Attempt to find and double-click the resizer, with retry
  function attemptClose(retriesLeft) {
    const tealIcon = findTealCloseIcon();
    
    if (tealIcon) {
      doubleClick(tealIcon);
    } else if (retriesLeft > 0) {
      setTimeout(() => attemptClose(retriesLeft - 1), 250);
    }
  }

  // Main click handler
  function handleClick(event) {
    const skapaButton = findSkapaPersonButton(event.target);
    if (!skapaButton) return;

    const altHeld = event.altKey;
    
    // Determine if we should close based on toggle and Alt key
    // Toggle ON:  close unless Alt held
    // Toggle OFF: close only if Alt held
    const shouldClose = autoCloseOn ? !altHeld : altHeld;

    if (shouldClose) {
      setTimeout(() => attemptClose(3), 500);
    }
  }

  // Listen for clicks on the document
  document.addEventListener('click', handleClick, true);
})();
