const skinTips = [
  "Always apply sunscreen daily.",
  "Cleanse your face twice a day.",
  "Moisturize regularly.",
  "Use gentle exfoliants.",
  "Remove makeup before sleep.",
  "Apply vitamin C serum.",
  "Use hydrating masks weekly.",
  "Avoid excessive sun exposure.",
  "Stay active with exercise.",
  "Eat fruits and vegetables.",
  "Avoid smoking.",
  "Use non-comedogenic products.",
  "Patch test new products.",
  "Clean your phone and pillowcases.",
  "Limit sugar intake.",
  "Manage stress levels.",
  "Apply eye cream daily.",
  "Use retinol at night if needed.",
  "Drink plenty of water.",
  "Avoid touching your face."
];

const hairTips = [
  "Massage your scalp regularly.",
  "Use mild shampoo.",
  "Condition your hair weekly.",
  "Avoid excessive heat styling.",
  "Trim split ends regularly.",
  "Eat protein-rich foods.",
  "Protect hair from sun.",
  "Use hair masks weekly.",
  "Avoid tight hairstyles.",
  "Don’t wash hair too often.",
  "Use natural oils.",
  "Comb gently to avoid breakage.",
  "Avoid chemical treatments frequently.",
  "Sleep on a silk pillowcase.",
  "Brush hair properly.",
  "Reduce stress levels.",
  "Limit use of hair dyes.",
  "Keep hair clean and dry.",
  "Protect hair while swimming.",
  "Drink plenty of water."
];

function showTips(list, containerId) {
  const container = document.getElementById(containerId);
  container.innerHTML = ""; // clear previous tips

  list.forEach((tip, index) => {
    const p = document.createElement("p");
    p.textContent = tip;
    container.appendChild(p);
    setTimeout(() => {
      p.style.opacity = 1;
    }, index * 300); // line-by-line reveal
  });
}

function showSkinTips() {
  showTips(skinTips, "skinTipsContainer");
}

function showHairTips() {
  showTips(hairTips, "hairTipsContainer");
}
