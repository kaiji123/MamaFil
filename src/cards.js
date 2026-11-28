// The team's danger-sign cards (Figma board, 28 Nov): 12 signs, each with
// Ask & Explain, Act and Companion role. Single source of truth for the app.
// [French title, English title, French symptoms, English symptoms]
export const SIGNS = [
  ["Saignement abondant", "Heavy bleeding", "Tout saignement vaginal pendant la grossesse, le travail ou après l'accouchement.", "Any vaginal bleeding during pregnancy, labour, or after birth."],
  ["Forte douleur au ventre", "Severe abdominal pain", "Douleur forte ou continue au ventre, surtout si elle ne diminue pas ou n'est pas comme des contractions normales.", "Strong or continuous abdominal pain, especially if it does not reduce or is different from normal contractions."],
  ["Forts maux de tête, vue floue", "Severe headache or blurred vision", "Fort mal de tête, taches devant les yeux, vue floue, vertiges ou confusion. Cela peut venir d'une tension trop haute (pré-éclampsie).", "A strong headache, seeing spots, blurred vision, dizziness, or confusion. These can be signs of high blood pressure or pre-eclampsia."],
  ["Gonflement du visage, des mains ou du corps", "Swelling of face, hands, or body", "Gonflement soudain, surtout avec mal de tête ou troubles de la vue.", "Sudden swelling, especially with headache or visual changes."],
  ["Eaux perdues trop tôt", "Waters breaking too early", "Les eaux coulent avant le début du travail, surtout avant 37 semaines, ou le liquide sent mauvais ou est vert ou brun.", "If the waters break before labour starts, especially before 37 weeks, or if the fluid smells bad or is green/brown."],
  ["Bébé mal placé (siège)", "Baby not positioned / breech", "Le bébé n'est pas tête en bas pour la naissance : la tête est haute, sous les côtes ou en haut du ventre.", "Baby is incorrectly positioned for birth: the head is high up under the rib cage or near the top of the uterus."],
  ["Convulsions ou évanouissement", "Convulsions or fainting", "Crises, perte de connaissance ou évanouissements répétés.", "Any seizures, loss of consciousness, or repeated fainting."],
  ["Travail trop tôt", "Labour starting too early", "Contractions régulières, mal au dos, pression dans le bas-ventre ou saignement avant 37 semaines.", "Regular contractions, back pain, pelvic pressure, or bleeding before 37 weeks."],
  ["Fièvre ou infection", "Fever or signs of infection", "Forte fièvre, frissons, faiblesse, pertes qui sentent mauvais, ou se sentir très mal.", "High fever, chills, weakness, foul-smelling discharge, or feeling very unwell."],
  ["Bébé bouge moins ou plus du tout", "Reduced or no baby movements", "Le bébé bouge beaucoup moins que d'habitude, ou la femme ne le sent plus bouger.", "If the baby moves much less than usual, or if the woman cannot feel the baby moving."],
  ["Difficulté à respirer, douleur à la poitrine", "Difficulty breathing or chest pain", "Essoufflement, douleur à la poitrine ou très grande faiblesse.", "Shortness of breath, chest pain, or extreme weakness."],
  ["Travail trop long", "Prolonged labour", "Le travail avance lentement ou n'avance plus.", "Labour progressing slowly or not progressing."],
];

// Signs a woman or her family can notice at home on an ordinary day (breech is found at a visit,
// prolonged labour only during labour). Used for the evening check-in.
export const HOME_SIGNS = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11];
// Signs offered on the red "I have a danger sign" button (everything except breech).
export const ALERT_SIGNS = [1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12];

// The three parts every card shares.
export const ASK = [
  ["Cela vous est-il déjà arrivé, à vous ou à quelqu'un que vous connaissez ? Que s'est-il passé ensuite ?", "Did it ever happen to you or anyone you know? What happened next?"],
  ["Comment diriez-vous ce problème ? À qui faites-vous confiance ?", "How would you communicate this problem? Who do you trust?"],
  ["De quoi avez-vous peur ?", "What are you afraid of?"],
];
export const act = (n) => [
  `${SIGNS[n - 1][0]} : c'est dangereux pour la vie de la mère et du bébé. Il faut agir tout de suite, on ne peut pas attendre. C'est seulement un autre chemin : l'accouchement peut encore bien se passer si vous agissez vite.`,
  `${SIGNS[n - 1][1]} is dangerous to the life of the mother and baby. Immediate action is needed. You cannot wait. This is just a different pathway: your birth can still be good if you act quick.`,
];
export const COMPANION = [
  ["Écoutez-la : que ressent-elle ?", "Listen to her: what is she feeling?"],
  ["Comment pouvez-vous aider ? Quelle chose concrète pouvez-vous faire pour la sécurité de la mère et du bébé ?", "How can you help? What one practical step can you take to ensure the safety of the mother and baby?"],
];

// Short SMS codes for each sign, as they appear in an SMS menu on a basic phone.
export const SIGN_SHORT_EN = { 1: "bleeding", 2: "pain", 3: "headache", 4: "swelling", 5: "waters", 6: "breech", 7: "fits", 8: "early labour", 9: "fever", 10: "baby moves less", 11: "breathing", 12: "long labour" };
export const SIGN_SHORT = { 1: "saign", 2: "douleur", 3: "tete/vue", 4: "gonfle", 5: "eaux", 6: "siege", 7: "convuls", 8: "travail tot", 9: "fievre", 10: "bebe bouge-", 11: "souffle", 12: "travail long" };
