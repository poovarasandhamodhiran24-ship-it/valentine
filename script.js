const captchaModal = document.getElementById('captcha-modal');
const grid = document.getElementById('grid');
const verifyBtn = document.getElementById('verify-btn');
const headerTitle = document.getElementById('instruction-text');
const modalHeader = document.getElementById('modal-header');

// State
let currentRound = 0;
let selectedTiles = new Set();

const TRAFFIC_LIGHT_URL = 'assets/traffic-light.png';

const VALENTINE_IMAGES = [
    'assets/valentine-1.png',
    'assets/valentine-2.png',
    'assets/valentine-3.png',
    'assets/valentine-4.png',
    'assets/valentine-5.png',
    'assets/valentine-6.png',
    'assets/valentine-7.png',
    'assets/valentine-8.png',
    'assets/valentine-9.png'
];

// 🚀 Auto Start Immediately (No Checkbox)
window.addEventListener('load', () => {
    startRound1();
});

// Round 1
function startRound1() {
    currentRound = 1;
    headerTitle.innerText = "traffic lights";
    setupGrid(TRAFFIC_LIGHT_URL, true);
}

// Round 2
function startRound2() {
    currentRound = 2;
    captchaModal.classList.add('valentine-mode');

    headerTitle.style.opacity = 0;
    setTimeout(() => {
        headerTitle.innerText = "my aalu👉👈";
        headerTitle.style.opacity = 1;
    }, 200);

    setupGrid(VALENTINE_IMAGES, false);
}

function setupGrid(source, isSliced) {
    grid.innerHTML = '';
    selectedTiles.clear();
    verifyBtn.disabled = true;

    for (let i = 0; i < 9; i++) {
        const tile = document.createElement('div');
        tile.classList.add('tile');

        if (isSliced) {
            tile.style.backgroundImage = `url('${source}')`;
            const col = i % 3;
            const row = Math.floor(i / 3);
            tile.style.backgroundPosition = `${col * 50}% ${row * 50}%`;
            tile.style.backgroundSize = '300% 300%';
        } else {
            tile.style.backgroundImage = `url('${source[i]}')`;
            tile.style.backgroundSize = 'cover';
            tile.style.backgroundPosition = 'center';
        }

        tile.dataset.index = i;
        tile.addEventListener('click', () => toggleTile(tile));
        grid.appendChild(tile);
    }
}

function toggleTile(tile) {
    const index = tile.dataset.index;

    if (selectedTiles.has(index)) {
        selectedTiles.delete(index);
        tile.classList.remove('selected');
    } else {
        selectedTiles.add(index);
        tile.classList.add('selected');
    }

    verifyBtn.disabled = selectedTiles.size === 0;
}

verifyBtn.addEventListener('click', () => {
    if (currentRound === 1) {
        verifyBtn.innerHTML = `
            <div class="loading-dots">
                <div class="dot"></div>
                <div class="dot"></div>
                <div class="dot"></div>
            </div>
        `;

        setTimeout(() => {
            verifyBtn.innerHTML = "VERIFY";
            startRound2();
        }, 1500);
    } else if (currentRound === 2) {
        const correctIndices = ['0', '3', '5', '8'];
        const selectedArray = Array.from(selectedTiles).sort();
        const correctArray = correctIndices.sort();

        const isCorrect =
            selectedArray.length === correctArray.length &&
            selectedArray.every((val, index) => val === correctArray[index]);

        if (isCorrect) {
            captchaModal.classList.add('hidden');
            document.getElementById('success-screen').classList.remove('hidden');
            launchConfetti();
        } else {
            const errorMessage = document.getElementById('error-message');
            errorMessage.classList.remove('hidden');

            modalHeader.classList.add('shake');
            setTimeout(() => {
                modalHeader.classList.remove('shake');
            }, 500);

            setTimeout(() => {
                selectedTiles.clear();
                document.querySelectorAll('.tile').forEach(tile =>
                    tile.classList.remove('selected')
                );
                verifyBtn.disabled = true;
                errorMessage.classList.add('hidden');
            }, 1500);
        }
    }
});

// Confetti
function launchConfetti() {
    const colors = ['#ff6b81', '#ff4757', '#ffffff'];

    for (let i = 0; i < 100; i++) {
        const conf = document.createElement('div');
        conf.style.position = 'fixed';
        conf.style.left = Math.random() * 100 + 'vw';
        conf.style.top = '-10vh';
        conf.style.width = '10px';
        conf.style.height = '10px';
        conf.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];
        conf.style.animation = `fall ${Math.random() * 3 + 2}s linear forwards`;
        document.body.appendChild(conf);
    }
}
