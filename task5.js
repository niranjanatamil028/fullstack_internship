// Mock API data stored locally (simulating API)
const skinList = [
    "Drink plenty of water to keep your skin hydrated.",
    "Use sunscreen daily to prevent sun damage.",
    "Exfoliate your skin 1-2 times per week for smoothness.",
    "Use a gentle cleanser suitable for your skin type.",
    "Moisturize twice daily to maintain skin barrier."
];

const hairList = [
    "Wash your hair 2-3 times per week to prevent dryness.",
    "Use conditioner to maintain hair softness.",
    "Avoid excessive heat styling to prevent breakage.",
    "Eat protein-rich foods to strengthen hair.",
    "Trim split ends regularly for healthy growth."
];

// Track current index for line-by-line reveal
let skinIndex = 0;
let hairIndex = 0;

// Show one skin advice per click
function showSkinAdvice() {
    if (!skinList.length) return;
    const container = document.getElementById("skinAdviceContainer");
    const p = document.createElement("p");
    p.textContent = skinList[skinIndex];
    container.appendChild(p);
    setTimeout(() => { p.style.opacity = 1; }, 100);

    skinIndex = (skinIndex + 1) % skinList.length;
}

// Show one hair advice per click
function showHairAdvice() {
    if (!hairList.length) return;
    const container = document.getElementById("hairAdviceContainer");
    const p = document.createElement("p");
    p.textContent = hairList[hairIndex];
    container.appendChild(p);
    setTimeout(() => { p.style.opacity = 1; }, 100);

    hairIndex = (hairIndex + 1) % hairList.length;
}
