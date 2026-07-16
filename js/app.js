// Game State Configuration
let gameState = {
    targetNumber: 0,
    currentCount: 0,
    starsEarned: 0,
    currentTheme: {},
    itemsTracked: [] // Tracks state of each generated visual grid item
};

// Fun kid-friendly icons and voice terms arrays
const gameThemes = [
    { icon: 'fa-solid fa-apple-whole', color: 'text-rose-500', bg: 'bg-rose-100', name: 'apples' },
    { icon: 'fa-solid fa-fish-fins', color: 'text-cyan-500', bg: 'bg-cyan-100', name: 'fish' },
    { icon: 'fa-solid fa-car', color: 'text-indigo-500', bg: 'bg-indigo-100', name: 'cars' },
    { icon: 'fa-solid fa-cookie', color: 'text-amber-700', bg: 'bg-amber-100', name: 'cookies' },
    { icon: 'fa-solid fa-star', color: 'text-yellow-400', bg: 'bg-yellow-100', name: 'stars' }
];

// Initialize Game Engine on Page Ready
window.addEventListener('DOMContentLoaded', () => {
    // Load previously accumulated reward star count if returning back
    const savedStars = localStorage.getItem('toddler_math_stars');
    if (savedStars) {
        gameState.starsEarned = parseInt(savedStars, 10);
        document.getElementById('stars-count').innerText = gameState.starsEarned;
    }
    generateNewLevel();
});

// Native Text-To-Speech Pronunciation Audio Engine
function speakWord(textToSpeak) {
    if ('speechSynthesis' in window) {
        // Cancel any sentences currently playing to avoid stacking sound lag
        window.speechSynthesis.cancel();
        
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.rate = 0.85; // Slightly slower, clear pacing voice clip for toddlers
        utterance.pitch = 1.3; // Higher child-friendly vocal intonation pitch response
        window.speechSynthesis.speak(utterance);
    }
}

// Generates an interactive nursery count stage
function generateNewLevel() {
    const gridContainer = document.getElementById('item-grid');
    gridContainer.innerHTML = ''; // Wipe old elements
    
    gameState.currentCount = 0;
    
    // Choose numbers within baseline Nursery/LKG developmental range (3 to 8)
    gameState.targetNumber = Math.floor(Math.random() * 6) + 3;
    
    // Pick a random visual graphic archetype object item
    gameState.currentTheme = gameThemes[Math.floor(Math.random() * gameThemes.length)];
    
    // Update Layout Headings Text Labels
    document.getElementById('target-number-display').innerText = gameState.targetNumber;
    const instructionText = `Tap ${gameState.targetNumber} ${gameState.currentTheme.name}!`;
    document.getElementById('instruction-text').innerText = instructionText;
    
    // Speak level instruction statement out loud instantly
    speakWord(instructionText);

    // Render interactive physical element buttons into viewport container space
    for (let i = 0; i < gameState.targetNumber; i++) {
        const itemButton = document.createElement('button');
        
        // Render large tactile round accessible targets
        itemButton.className = `w-20 h-20 md:w-28 md:h-28 rounded-3xl bg-slate-100 border-4 border-slate-200 flex items-center justify-center transition-all duration-200 active:scale-90 shadow-sm text-4xl md:text-5xl text-slate-400`;
        itemButton.innerHTML = `<i class="${gameState.currentTheme.icon}"></i>`;
        
        // Assign tracking attributes
        itemButton.dataset.index = i;
        itemButton.dataset.tapped = "false";
        
        // Touch Interaction Trigger Click Hooks
        itemButton.onclick = () => handleItemTap(itemButton);
        
        gridContainer.appendChild(itemButton);
    }
}

// Handles item selection counting execution logic paths
function handleItemTap(buttonElement) {
    // Stop calculations if the child touches a previously tapped block item again
    if (buttonElement.dataset.tapped === "true") return;
    
    // Lock asset item out from consecutive multi-taps registering double actions
    buttonElement.dataset.tapped = "true";
    gameState.currentCount++;
    
    // Dynamic styles transformations swap target colors active bright styles metrics
    buttonElement.className = `w-20 h-20 md:w-28 md:h-28 rounded-3xl ${gameState.currentTheme.bg} border-4 border-emerald-400 flex items-center justify-center shadow-md text-4xl md:text-5xl ${gameState.currentTheme.color} pop-animation scale-110`;
    
    // Speak current step index numeric out loud instantly
    speakWord(gameState.currentCount.toString());
    
    // Win Condition Evaluation check matching game goals reached bounds array length 
    if (gameState.currentCount === gameState.targetNumber) {
        executeWinSequence();
    }
}

// Success celebrations rewards handlers updates
function executeWinSequence() {
    gameState.starsEarned++;
    localStorage.setItem('toddler_math_stars', gameState.starsEarned);
    
    // Delays voice victory lines slightly until final number spoken settles clear
    setTimeout(() => {
        document.getElementById('stars-count').innerText = gameState.starsEarned;
        
        const victoryPhrases = [
            "Good job! You did it!",
            "Super! Outstanding counting!",
            "Wow! You are so smart!",
            "Perfect! Hurray!"
        ];
        const chosenPhrase = victoryPhrases[Math.floor(Math.random() * victoryPhrases.length)];
        
        document.getElementById('instruction-text').innerText = chosenPhrase;
        speakWord(chosenPhrase);
    }, 900);
          }
