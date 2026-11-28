// Phone-side logic for Mado's assistant. Everything here works offline;
// only the personalised AI reply needs signal (see server/assistant.js).
import { CH, SIGNS } from "./journey.js";

export const HOT = 33; // °C at which the phone checks on her water by itself

// Sample past data: what Mado logged on the two previous days.
export const PAST_FOOD = [
  { day: "avant-hier", en: "two days ago", foods: ["Fufu", "Pondu", "Petits poissons salés"], water: 4 },
  { day: "hier", en: "yesterday", foods: ["Fufu", "Pondu"], water: 3 },
];
export const FOODS = [["Fufu", "Cassava fufu"], ["Pondu", "Cassava leaves"], ["Haricots", "Beans"], ["Poisson", "Fish"], ["Œufs", "Eggs"], ["Arachides", "Groundnuts"], ["Mbinzo", "Caterpillars"], ["Fruits", "Fruit"], ["Peu mangé", "Ate little"]];

// Food groups for the nutrition check-up.
export const GROUPS = [["base", "Base", "Staple", ["Fufu"]], ["vert", "Légumes verts", "Greens", ["Pondu"]], ["prot", "Protéines", "Protein", ["Haricots", "Poisson", "Œufs", "Arachides", "Mbinzo", "Petits poissons salés"]], ["fruit", "Fruits", "Fruit", ["Fruits"]]];
export const groupsOf = (foods) => GROUPS.filter(([, , , list]) => foods.some((f) => list.includes(f))).map(([k]) => k);
export const nutritionDays = (a) => [...PAST_FOOD.map((d) => ({ day: d.day, en: d.en, foods: d.foods })), { day: "aujourd'hui", en: "today", foods: a.food }];

// Proactive nutrition check-up: once a day, offline. Shows the last three days and asks about today.
export const nutritionOpener = (a, post) => ({
  who: "nutri", local: true,
  fr: post ? "Bonjour Mado. Pour vous et B1, qu'avez-vous mangé aujourd'hui ? Allaiter demande un repas de plus chaque jour." : "Bonjour Mado. Petit bilan repas : qu'avez-vous mangé aujourd'hui ?",
  en: post ? "Good morning Mado. For you and B1, what have you eaten today? Breastfeeding needs one extra meal a day." : "Good morning Mado. Quick meal check: what have you eaten today?",
  quick: [{ fr: "Noter mes repas", en: "Log my meals", openFood: true }],
});
export const ironQuestion = () => ({
  who: "bot", local: true,
  fr: "Avez-vous pris votre comprimé de fer et d'acide folique aujourd'hui ?", en: "Have you taken your iron and folic acid tablet today?",
  quick: [{ fr: "Oui", en: "Yes", iron: "yes" }, { fr: "Pas encore", en: "Not yet", iron: "no" }, { fr: "Plus de comprimés", en: "None left", iron: "none" }],
});
export function offlineIronReply(v) {
  if (v === "yes") return { fr: "Très bien. Prenez-le avec un fruit ou de l'eau, pas avec le thé ou le café : le fer passe mieux.", en: "Very good. Take it with fruit or water, not with tea or coffee: the iron is absorbed better." };
  if (v === "no") return { fr: "Prenez-le aujourd'hui avec votre repas. Le fer aide votre sang et le bébé.", en: "Take it today with your meal. Iron helps your blood and the baby." };
  return { fr: "Demandez des comprimés au centre de santé à votre prochaine visite, ou par Maman Thérèse. N'achetez pas de médicaments au marché sans avis.", en: "Ask the health centre for more at your next visit, or through Maman Thérèse. Don't buy medicines at the market without advice." };
}
const PROTEIN = ["Haricots", "Poisson", "Œufs", "Arachides", "Mbinzo", "Petits poissons salés"];
export const WATER_OPTS = [["0 à 2 verres", "0–2 glasses", 1], ["3 à 5 verres", "3–5 glasses", 4], ["6 ou plus", "6 or more", 7]];

// Danger words on the phone itself, so a warning never waits for the network or the AI.
const DANGER_WORDS = [
  [1, /saign|du sang|bleed|makila/i],
  [2, /douleur|ventre dur|mal au ventre|\bpain\b/i],
  [3, /mal (à|a) la t[eê]te|maux de t[eê]te|vue|flou|vertige|[ée]tourdi|confus|headache|blurred|dizz/i],
  [4, /gonfl|enfl[ée]|swell|swollen/i],
  [5, /perdu les eaux|eaux.{0,8}(coul|cass|perdu)|waters?.{0,6}(broke|broken)/i],
  [7, /convuls|crise|[ée]vanoui|perdu connaissance|\bfits?\b|seizure|faint/i],
  [8, /contraction|en travail|\blabou?r\b/i],
  [9, /fi[eè]vre|frisson|pertes.{0,20}(odeur|sent)|fever|chills/i],
  [10, /b[ée]b[ée].{0,12}(bouge|remue).{0,6}(moins|pas|plus)|baby.{0,12}(not|less).{0,6}mov/i],
  [11, /respir|essouffl|souffle|poitrine|breath|chest/i],
];
export const detectDanger = (text) => DANGER_WORDS.filter(([, re]) => re.test(text)).map(([n]) => n);

export const heatOpener = (temp) => ({
  who: "bot",
  fr: `Il fait ${temp}°C à Nkondo aujourd'hui. Combien de verres d'eau avez-vous bus depuis ce matin ?`,
  en: `It's ${temp}°C in Nkondo today. How many glasses of water have you had since this morning?`,
  quick: WATER_OPTS.map(([fr, en, n]) => ({ fr, en, water: n })),
  local: true,
});

export function offlineWaterReply(glasses, temp) {
  if (glasses <= 2) return { fr: `C'est peu pour ${temp}°C. Buvez un verre d'eau bouillie maintenant, puis un verre chaque heure. Visez 8 à 10 verres aujourd'hui, et restez à l'ombre à midi.`, en: `That's little for ${temp}°C. Drink a glass of boiled water now, then one every hour. Aim for 8 to 10 today, and stay in the shade at midday.` };
  if (glasses <= 5) return { fr: "Bien. Encore 4 ou 5 verres d'ici ce soir, un à la fois. Gardez une bouteille d'eau bouillie près de vous.", en: "Good. 4 or 5 more glasses by tonight, one at a time. Keep a bottle of boiled water near you." };
  return { fr: "Très bien ! Continuez un verre à la fois jusqu'au soir.", en: "Very good! Keep going, one glass at a time, until evening." };
}

export function offlineFoodReply(today, post = false) {
  const days = [...PAST_FOOD.map((d) => d.foods), today];
  const has = (k) => days.map((f) => groupsOf(f).includes(k));
  const prot = has("prot"), vert = has("vert"), fruit = has("fruit");
  const tips = [], tipsEn = [];
  if (today.includes("Peu mangé")) { tips.push("Vous avez peu mangé : prenez de petits repas plus souvent, et une poignée d'arachides entre les repas."); tipsEn.push("You ate little: have small meals more often, and a handful of groundnuts in between."); }
  if (!prot[1] && !prot[2]) { tips.push("Pas de protéines hier ni aujourd'hui : ajoutez des haricots, un œuf ou du poisson au prochain repas."); tipsEn.push("No protein yesterday or today: add beans, an egg or fish at your next meal."); }
  if (!vert[2]) { tips.push("Ajoutez du pondu ou des feuilles vertes, pour le fer."); tipsEn.push("Add pondu or green leaves, for iron."); }
  if (!fruit.some(Boolean)) { tips.push("Pas de fruit depuis trois jours : une mangue ou un safou aide le fer à passer."); tipsEn.push("No fruit in three days: a mango or safou helps the iron get absorbed."); }
  if (post) { tips.push("Vous allaitez B1 : un repas de plus par jour et beaucoup d'eau."); tipsEn.push("You're breastfeeding B1: one extra meal a day and plenty of water."); }
  const worry = prot.filter(Boolean).length === 0 || (today.includes("Peu mangé") && !prot[2]);
  if (worry) { tips.splice(1, 0, "Parlez de vos repas à l'infirmier à la prochaine visite."); tipsEn.splice(1, 0, "Mention your meals to the nurse at your next visit."); }
  if (!tips.length) return { fr: "Vos repas sont variés ces derniers jours, c'est très bien. Continuez !", en: "Your meals have been varied these last days, very good. Keep going!" };
  return { fr: tips.slice(0, 3).join(" "), en: tipsEn.slice(0, 3).join(" ") };
}

// What the AI is told about Mado. Built from the passport state and her phone's logs.
export function buildContext(s, a, temp) {
  const c = CH[s.ch], post = s.ch >= 8;
  return {
    now: post ? `day ${s.ch === 8 ? 0 : s.ch === 9 ? 6 : s.ch === 10 ? 7 : 42} after birth` : `pregnant, week ${c.wk}`,
    risk: s.level === "red" ? "red: previous caesarean, labour with bleeding" : "amber: previous caesarean (scarred uterus), fifth pregnancy",
    plan: post ? "postnatal visit at Mbila health centre on day 10, midwife visits day 8" : "give birth at Vanga Hospital, travel there at 37 weeks by the neighbour's motorbike",
    blood_pressure: s.ch >= 6 ? "120/80, 125/80, 100/60 in labour" : "120/80 at 14 weeks, 125/80 at 23 weeks",
    medicines: "iron and folic acid from the health centre",
    baby: post ? "son B1, born at 36 weeks by caesarean, 2.3 kg, breastfeeding" : null,
    weather: { place: "Nkondo", temperature_c: temp },
    water_today_glasses: a.water,
    iron_folic_today: a.iron ?? "not asked yet",
    food_groups_by_day: nutritionDays(a).map((d) => ({ day: d.en, groups: groupsOf(d.foods) })),
    food_log: [...PAST_FOOD.map((d) => ({ day: d.en, foods: d.foods, water_glasses: d.water })), { day: "today", foods: a.food }],
    danger_signs: SIGNS.map((x, i) => `${i + 1} ${x[1]}`).join(", "),
  };
}
