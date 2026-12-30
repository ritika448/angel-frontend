// Accessible custom romantic dropdown that stays synced with its underlying <select>.

const ICON_BADGES = {
  '♥': '♥',
  '✦': '✦',
  '✿': '✿',
  '♡': '♡',
};

function parseOptionParts(label) {
  const trimmed = label.trim();
  const firstChar = trimmed.charAt(0);
  if (ICON_BADGES[firstChar]) {
    return { icon: firstChar, text: trimmed.slice(1).trim() };
  }
  return { icon: '✦', text: trimmed };
}

/**
 * Enhances a native <select> with a custom ivory-and-gold popover menu.
 */
export function enhanceCuteSelect(select) {
  if (!select || select.dataset.cuteEnhanced === 'true') return;
  select.dataset.cuteEnhanced = 'true';

  const wrapper = document.createElement('div');
  wrapper.className = 'cute-select';

  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'cute-select__trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');

  const triggerValue = document.createElement('span');
  triggerValue.className = 'cute-select__value';

  const triggerArrow = document.createElement('span');
  triggerArrow.className = 'cute-select__arrow';
  triggerArrow.setAttribute('aria-hidden', 'true');
  triggerArrow.textContent = '▾';

  trigger.append(triggerValue, triggerArrow);

  const menu = document.createElement('div');
  menu.className = 'cute-select__menu';
  menu.setAttribute('role', 'listbox');
  menu.hidden = true;

  const optionButtons = [];

  const syncFromSelect = () => {
    const selectedOpt = select.options[select.selectedIndex] || select.options[0];
    const isPlaceholder = selectedOpt?.disabled;
    const { icon, text } = parseOptionParts(selectedOpt ? selectedOpt.textContent : '');

    triggerValue.innerHTML = '';
    const iconSpan = document.createElement('span');
    iconSpan.className = 'cute-select__badge';
    iconSpan.setAttribute('aria-hidden', 'true');
    iconSpan.textContent = icon;

    const textSpan = document.createElement('span');
    textSpan.textContent = text;

    triggerValue.append(iconSpan, textSpan);
    trigger.classList.toggle('is-placeholder', Boolean(isPlaceholder));
    trigger.disabled = select.disabled;

    optionButtons.forEach(({ btn, option }) => {
      const isSelected = option.index === select.selectedIndex && !option.disabled;
      btn.classList.toggle('is-selected', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });
  };

  const closeMenu = () => {
    if (menu.hidden) return;
    menu.hidden = true;
    wrapper.classList.remove('is-open');
    trigger.setAttribute('aria-expanded', 'false');
  };

  const openMenu = () => {
    if (select.disabled) return;
    document.querySelectorAll('.cute-select.is-open').forEach((other) => {
      if (other !== wrapper) {
        other.classList.remove('is-open');
        const otherMenu = other.querySelector('.cute-select__menu');
        const otherTrigger = other.querySelector('.cute-select__trigger');
        if (otherMenu) otherMenu.hidden = true;
        otherTrigger?.setAttribute('aria-expanded', 'false');
      }
    });
    menu.hidden = false;
    wrapper.classList.add('is-open');
    trigger.setAttribute('aria-expanded', 'true');
  };

  const buildOptions = () => {
    optionButtons.length = 0;
    menu.innerHTML = '';
    Array.from(select.options).forEach((option) => {
      if (option.disabled) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cute-select__option';
      btn.setAttribute('role', 'option');

      const { icon, text } = parseOptionParts(option.textContent || '');
      const iconEl = document.createElement('span');
      iconEl.className = 'cute-select__option-icon';
      iconEl.setAttribute('aria-hidden', 'true');
      iconEl.textContent = icon;

      const labelEl = document.createElement('span');
      labelEl.className = 'cute-select__option-label';
      labelEl.textContent = text;

      const checkEl = document.createElement('span');
      checkEl.className = 'cute-select__option-check';
      checkEl.setAttribute('aria-hidden', 'true');
      checkEl.textContent = '♥';

      btn.append(iconEl, labelEl, checkEl);
      btn.addEventListener('click', () => {
        select.value = option.value;
        select.dispatchEvent(new Event('change', { bubbles: true }));
        syncFromSelect();
        closeMenu();
        trigger.focus();
      });

      optionButtons.push({ btn, option });
      menu.append(btn);
    });
    syncFromSelect();
  };

  buildOptions();

  select.parentNode.insertBefore(wrapper, select);
  select.classList.add('cute-select__native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  wrapper.append(trigger, select, menu);

  trigger.addEventListener('click', () => {
    if (menu.hidden) openMenu();
    else closeMenu();
  });

  trigger.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
      if (menu.hidden) {
        event.preventDefault();
        openMenu();
        optionButtons[0]?.btn.focus();
      }
    } else if (event.key === 'Escape') {
      closeMenu();
    }
  });

  menu.addEventListener('keydown', (event) => {
    const idx = optionButtons.findIndex(({ btn }) => btn === document.activeElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      optionButtons[(idx + 1) % optionButtons.length]?.btn.focus();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      optionButtons[(idx - 1 + optionButtons.length) % optionButtons.length]?.btn.focus();
    } else if (event.key === 'Escape') {
      closeMenu();
      trigger.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (!wrapper.contains(event.target)) closeMenu();
  });

  select.addEventListener('change', syncFromSelect);
  select.addEventListener('av:refresh-options', buildOptions);
  select.form?.addEventListener('reset', () => {
    window.setTimeout(syncFromSelect, 0);
  });

  // Watch disabled state changes (e.g. RSVP guests selector)
  const observer = new MutationObserver(syncFromSelect);
  observer.observe(select, { attributes: true, attributeFilter: ['disabled'] });

  syncFromSelect();
}
