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

function generatePalette(count) {
    grid.innerHTML = '';
    const format= colorFormatSelect.value;

    for (let i = 0; i < count; i++) {
        const color = getRandomColor(format);

        const box = document.createElement('section');
        box.classList.add('color-box');
        box.style.backgroundColor = color.background;

        const label = document.createElement('span');
        label.classList.add('color-code');
        label.textContent = color.hex;
        label.style.color = getLabelColor(color.hex);
        box.appendChild(label);

        grid.appendChild(box);
    }
}

generateBtn.addEventListener('click', () => {
    const count = Number(colorCountSelect.value);
    generatePalette(count);
});

generatePalette(Number(colorCountSelect.value));
