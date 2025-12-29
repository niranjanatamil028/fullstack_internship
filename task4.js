const skinTips = [
    "Always apply sunscreen daily.",
    "Drink plenty of water.",
    "Cleanse your face twice a day.",
    "Moisturize regularly.",
    "Use gentle exfoliants.",
    "Remove makeup before sleep.",
    "Avoid touching your face.",
    "Sleep at least 7-8 hours.",
    "Use vitamin C serum.",
    "Apply eye cream.",
    "Use hydrating masks weekly.",
    "Avoid excessive sun exposure.",
    "Stay active with exercise.",
    "Eat fruits and vegetables.",
    "Avoid smoking.",
    "Use non-comedogenic products.",
    "Patch test new products.",
    "Clean your phone and pillowcases.",
    "Limit sugar intake.",
    "Manage stress levels."
];

const hairTips = [
    "Massage your scalp regularly.",
    "Use mild shampoo.",
    "Condition your hair weekly.",
    "Avoid excessive heat styling.",
    "Trim split ends regularly.",
    "Eat protein-rich foods.",
    "Drink plenty of water.",
    "Protect hair from sun.",
    "Use hair masks weekly.",
    "Avoid tight hairstyles.",
    "Don’t wash hair too often.",
    "Use natural oils.",
    "Comb gently to avoid breakage.",
    "Avoid chemical treatments frequently.",
    "Sleep on silk pillowcase.",
    "Brush hair properly.",
    "Reduce stress levels.",
    "Limit use of hair dyes.",
    "Keep hair clean and dry.",
    "Protect hair while swimming."
];

function showSkinTips() {
    const container = document.getElementById("skinTipsContainer");
    container.innerHTML = "";
    skinTips.forEach((tip, index) => {
        const p = document.createElement("p");
        p.textContent = tip;
        container.appendChild(p);
        setTimeout(() => {
            p.style.opacity = 1;
        }, index * 500);
    });
}

function showHairTips() {
    const container = document.getElementById("hairTipsContainer");
    container.innerHTML = "";
    hairTips.forEach((tip, index) => {
        const p = document.createElement("p");
        p.textContent = tip;
        container.appendChild(p);
        setTimeout(() => {
            p.style.opacity = 1;
        }, index * 500);
    });
}
