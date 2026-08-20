const generateBtn = document.getElementById('generate-btn');
const colorCountSelect = document.getElementById('color-count');
const grid = document.getElementById('palette-grid');

function getRandomColor(){
    const randomInt = Math.floor(Math.random() * 0xffffff);
    const hex = randomInt.toString(16).padStart(6, '0');
    return `#${hex}`;       
}

function generatePalette(count) {
    grid.innerHTML = '';
    for (let i = 0; i < count; i++) {
        const box = document.createElement('div');
        box.classList.add('color-box');
        box.style.backgroundColor = getRandomColor();
        grid.appendChild(box);
    }
}

generateBtn.addEventListener('click', () => {
    const count = Number(colorCountSelect.value);
    generatePalette(count);
});

generatePalette(Number(colorCountSelect.value));
