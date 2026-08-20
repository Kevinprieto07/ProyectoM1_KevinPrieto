const generateBtn = document.getElementById('generate-btn');
const colorCountSelect = document.getElementById('color-count');
const colorFormatSelect = document.getElementById('color-format');
const grid = document.getElementById('palette-grid');

function hslToHex(h, s, l) {
  s /= 100;
  l /= 100;

  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  const toHex = (n) => Math.round(f(n) * 255).toString(16).padStart(2, '0');

  return `#${toHex(0)}${toHex(8)}${toHex(4)}`;
}

function getRandomColor(format) {
  if (format === 'hsl') {
    const h = Math.floor(Math.random() * 360);
    const s = Math.floor(Math.random() * 40) + 50; 
    const l = Math.floor(Math.random() * 40) + 40; 

    return {
      background: `hsl(${h}, ${s}%, ${l}%)`,
      hex: hslToHex(h, s, l),
    }
  }

    const randomInt = Math.floor(Math.random() * 0xffffff);
    const hex = `#${randomInt.toString(16).padStart(6, '0')}`;
    return { background: hex, hex };
}

function getLabelColor(hex) {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const brightness = (r * 299 + g * 587 + b * 114) / 1000 / 255;

  return brightness > 0.6 ? 'rgba(0, 0, 0, 0.45)' : 'rgba(255, 255, 255, 0.55)';
}

let currentColors = [];

function lockIcon(locked) {
    const lock = locked
        ? '<path d="M8 10V7a4 4 0 0 1 8 0v3" />'
        : '<path d="M8 10V7a4 4 0 0 1 7.2-2.4" />';
    return `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    ${lock}
    <rect x="5" y="10" width="14" height="10" rx="2" />
    <circle cx="12" cy="14.3" r="1.1" fill="currentColor" stroke="none" />
    <path d="M12 15.4v1.6" />
  </svg>`;
}

async function copyToClipboard(text, box) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (err) {
    return;
  }

  const tooltip = document.createElement('div');
  tooltip.classList.add('copied-tooltip');
  tooltip.textContent = 'Color copiado';
  box.appendChild(tooltip);

  tooltip.addEventListener('animationend', () => tooltip.remove());
}

function renderGrid(colors) {
  grid.innerHTML = '';

  colors.forEach((color) => {
     const box = document.createElement('section');
     box.classList.add('color-box');
     box.style.backgroundColor = color.background;
     box.addEventListener('click', () => copyToClipboard(color.hex, box));

     const meta = document.createElement('div');
     meta.classList.add('color-meta');

     const metaColor = getLabelColor(color.hex);

     const lockBtn = document.createElement('button');
     lockBtn.classList.add('lock-btn');
     lockBtn.type = 'button';
     lockBtn.style.color = metaColor;

    function updateLockButton() {
      lockBtn.innerHTML = lockIconSVG(color.locked);
      lockBtn.setAttribute('aria-label', color.locked ? 'Desanclar color' : 'Anclar color');
      lockBtn.title = color.locked ? '' : 'Anclar color';
    }
    updateLockButton();

    lockBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      color.locked = !color.locked;
      updateLockButton();
    });

    const label = document.createElement('span');
    label.classList.add('color-code');
    label.textContent = color.hex;
    label.style.color = metaColor;

    meta.appendChild(lockBtn);
    meta.appendChild(label);
    box.appendChild(meta);
    grid.appendChild(box);
  });
}


function generatePalette(count) {
    const format= colorFormatSelect.value;
    const newColors = [];

    for (let i = 0; i < count; i++) {
       if (currentColors[i] && currentColors[i].locked) {
      newColors.push(currentColors[i]);
    } else {
      const color = getRandomColor(format);
      newColors.push({ ...color, locked: false });
    }
    }
    currentColors = newColors;
    renderGrid(currentColors);
}

generateBtn.addEventListener('click', () => {
    const count = Number(colorCountSelect.value);
    generatePalette(count);
});

generatePalette(Number(colorCountSelect.value));
