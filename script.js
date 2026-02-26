document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const dice1 = document.getElementById('dice1');
    const dice2 = document.getElementById('dice2');
    const rollBtn = document.getElementById('rollBtn');
    const resultDisplay = document.getElementById('resultDisplay');
    const p1Name = document.getElementById('p1Name');
    
    // Modal Elements
    const nameModal = document.getElementById('nameModal');
    const editNameBtn = document.getElementById('editNameBtn');
    const nameInput = document.getElementById('nameInput');
    const cancelNameBtn = document.getElementById('cancelNameBtn');
    const saveNameBtn = document.getElementById('saveNameBtn');

    // State
    let isRolling = false;
    let userName = localStorage.getItem('diceGame_userName') || 'Player 1';
    
    // Initialize UI
    p1Name.textContent = userName;

    // --- GAME LOGIC ---

    const rollDice = () => {
        if (isRolling) return;

        isRolling = true;
        rollBtn.disabled = true;
        rollBtn.textContent = 'Zarlar Atılıyor...';
        resultDisplay.textContent = 'Bakalım ne gelecek?';
        resultDisplay.style.color = 'var(--text-color)';

        // Animation start
        dice1.classList.add('rolling');
        dice2.classList.add('rolling');

        const animationDuration = 3000; // 3 seconds
        const intervalSpeed = 100; // Change dice image every 100ms
        
        // Interval for visual "rolling" effect
        const rollInterval = setInterval(() => {
            const temp1 = Math.floor(Math.random() * 6) + 1;
            const temp2 = Math.floor(Math.random() * 6) + 1;
            dice1.src = `images/dice${temp1}.png`;
            dice2.src = `images/dice${temp2}.png`;
        }, intervalSpeed);

        // Final Result
        setTimeout(() => {
            clearInterval(rollInterval);
            
            const result1 = Math.floor(Math.random() * 6) + 1;
            const result2 = Math.floor(Math.random() * 6) + 1;

            dice1.src = `images/dice${result1}.png`;
            dice2.src = `images/dice${result2}.png`;

            dice1.classList.remove('rolling');
            dice2.classList.remove('rolling');

            determineWinner(result1, result2);
            
            isRolling = false;
            rollBtn.disabled = false;
            rollBtn.textContent = 'Tekrar Zar At!';
        }, animationDuration);
    };

    const determineWinner = (p1, pc) => {
        if (p1 > pc) {
            resultDisplay.textContent = `🎉 ${userName} Kazandı!`;
            resultDisplay.style.color = 'var(--win-color)';
        } else if (pc > p1) {
            resultDisplay.textContent = `❌ Kaybettin! PC Kazandı.`;
            resultDisplay.style.color = 'var(--loss-color)';
        } else {
            resultDisplay.textContent = `🤝 Berabere!`;
            resultDisplay.style.color = 'var(--draw-color)';
        }
    };

    // --- MODAL LOGIC ---

    const openModal = () => {
        nameInput.value = userName;
        nameModal.classList.add('active');
        nameInput.focus();
    };

    const closeModal = () => {
        nameModal.classList.remove('active');
    };

    const saveName = () => {
        const newName = nameInput.value.trim();
        if (newName) {
            userName = newName;
            p1Name.textContent = userName;
            localStorage.setItem('diceGame_userName', userName);
            closeModal();
        }
    };

    // --- EVENT LISTENERS ---

    rollBtn.addEventListener('click', rollDice);
    
    editNameBtn.addEventListener('click', openModal);
    cancelNameBtn.addEventListener('click', closeModal);
    saveNameBtn.addEventListener('click', saveName);

    // Close modal on click outside
    window.addEventListener('click', (e) => {
        if (e.target === nameModal) closeModal();
    });

    // Enter key to save name
    nameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') saveName();
    });
});
