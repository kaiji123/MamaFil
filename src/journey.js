// Mado's journey: story data and state transitions.
// Every transition takes a state and returns a new one, so React can hold it in useReducer.
import { TEAM, WARD } from "./content.js";

import { SIGNS, HOME_SIGNS, SIGN_SHORT_EN, act as actText } from "./cards.js";
export { SIGNS };
export const YN = [["Oui", "Yes", 1], ["Non", "No", 0]];

// Follow-up questions asked after a yes to each danger sign.
const FU = {
  1: [{ fr: "Combien de sang ?", en: "How much blood?", opts: [["Quelques gouttes", "A few drops"], ["Un pagne mouillé", "Soaks a cloth"], ["Beaucoup, caillots", "A lot, clots"]] }, { fr: "Avec douleur au ventre ?", en: "With belly pain?", opts: YN }],
  2: [{ fr: "Depuis combien de temps ?", en: "For how long?", opts: [["Moins d'1 h", "Under 1 h"], ["1 à 6 h", "1 to 6 h"], ["Plus de 6 h", "Over 6 h"]] }, { fr: "Le ventre reste dur ?", en: "Does the belly stay hard?", opts: YN }],
  3: [{ fr: "Voyez-vous flou ou des lumières ?", en: "Blurred vision or flashes?", opts: YN }, { fr: "Visage ou mains gonflés ?", en: "Swollen face or hands?", opts: YN }],
  5: [{ fr: "Couleur du liquide ?", en: "Colour of the fluid?", opts: [["Clair", "Clear"], ["Vert ou brun", "Green or brown"], ["Avec du sang", "With blood"]] }, { fr: "Depuis quand ?", en: "Since when?", opts: [["Moins de 6 h", "Under 6 h"], ["6 à 12 h", "6 to 12 h"], ["Plus de 12 h", "Over 12 h"]] }],
  7: [{ fr: "Est-elle réveillée maintenant ?", en: "Is she awake now?", opts: YN }, { fr: "Combien de crises ?", en: "How many fits?", opts: [["Une", "One"], ["Plusieurs", "Several"]] }],
  8: [{ fr: "Contractions toutes les… ?", en: "Contractions every…?", opts: [["Plus de 10 min", "Over 10 min"], ["5 à 10 min", "5 to 10 min"], ["Moins de 5 min", "Under 5 min"]] }],
  9: [{ fr: "Depuis combien de jours ?", en: "For how many days?", opts: [["1 jour", "1 day"], ["2 à 3 jours", "2 to 3 days"], ["Plus de 3", "Over 3 days"]] }, { fr: "Pertes qui sentent mauvais ?", en: "Foul-smelling discharge?", opts: YN }],
  10: [{ fr: "Le bébé a-t-il bougé depuis ce matin ?", en: "Has the baby moved since this morning?", opts: [["Un peu", "A little"], ["Pas du tout", "Not at all"]] }],
  12: [{ fr: "Depuis combien d'heures en travail ?", en: "Hours in labour?", opts: [["12 à 18 h", "12 to 18 h"], ["Plus de 18 h", "Over 18 h"]] }],
  4: [{ fr: "Avec mal de tête ou vue trouble ?", en: "With headache or blurred vision?", opts: YN }],
  11: [{ fr: "Pouvez-vous parler sans être essoufflée ?", en: "Can you speak without getting out of breath?", opts: YN }],
};
const DEP = [
  { dep: 1, fr: "Êtes-vous partie vers le centre de santé ?", en: "Have you left for the health centre?", opts: [["Oui, en route", "Yes, on the way"], ["Pas encore", "Not yet"]] },
  { dep: 1, fr: "Comment voyagez-vous ?", en: "How are you travelling?", opts: [["Moto", "Motorbike"], ["Voiture", "Car"], ["À pied", "On foot"], ["Pas de transport", "No transport"]] },
  { dep: 1, fr: "Qui est avec vous ?", en: "Who is with you?", opts: [["Pascal", "Pascal"], ["Thérèse", "Thérèse"], ["Esther", "Esther"], ["Personne", "Nobody"]] },
];
// Postnatal check-in. `bad` is the answer index that needs a visit.
const POST = [
  { fr: "Saignez-vous beaucoup ?", en: "Are you bleeding a lot?", opts: YN, bad: 0 },
  { fr: "Avez-vous de la fièvre ?", en: "Do you have a fever?", opts: YN, bad: 0 },
  { fr: "La plaie de césarienne coule ou devient rouge ?", en: "Is the caesarean wound leaking or red?", opts: YN, bad: 0 },
  { fr: "Le bébé B1 tète-t-il bien ?", en: "Is baby B1 feeding well?", opts: YN, bad: 1 },
  { fr: "Le bébé est-il chaud ou froid au toucher ?", en: "Does the baby feel hot or cold?", opts: YN, bad: 0 },
  { fr: "Le bébé respire-t-il vite ou avec peine ?", en: "Is the baby breathing fast or with effort?", opts: YN, bad: 0 },
  { fr: "Vous sentez-vous très triste ou seule ?", en: "Do you feel very sad or alone?", opts: YN, bad: 0 },
];
// Short check-ins: one screen of tick boxes. "None" is a single tap.
const DAILY = () => [{ multi: "signs", fr: "Ce soir, avez-vous un de ces signes ?", en: "Tonight, do you have any of these signs?", opts: HOME_SIGNS.map((n) => SIGNS[n - 1]), ids: HOME_SIGNS, short: HOME_SIGNS.map((n) => SIGN_SHORT_EN[n]), none: ["Aucun signe", "No signs"] }];
const POSTQ = [{ multi: "post", fr: "Cochez ce qui vous inquiète, pour vous ou pour B1.", en: "Tick anything that worries you, for you or for B1.",
  opts: [["Je saigne beaucoup", "Heavy bleeding"], ["J'ai de la fièvre", "Fever"], ["La plaie coule ou rougit", "Wound leaking or red"], ["Je suis très triste", "Feeling very sad"], ["B1 tète mal", "B1 not feeding well"], ["B1 chaud ou froid", "B1 hot or cold"], ["B1 respire vite", "B1 breathing fast"]],
  short: ["bleeding", "fever", "wound", "sad", "B1 feeds badly", "B1 hot/cold", "B1 fast breath"],
  none: ["Tout va bien", "All is well"] }];
// After any sign: at most two follow-ups (the most urgent signs first) and one departure question.
const URGENCY = [7, 11, 1, 3, 10, 5, 2, 4, 8, 12, 9];
const pickFU = (signs) => URGENCY.filter((n) => signs.includes(n)).slice(0, 2).map((n) => FU[n][0]);
const DEP_SHORT = [{ dep: 1, fr: "Pouvez-vous partir maintenant ?", en: "Can you leave now?", opts: [["Oui, transport prêt", "Yes, transport ready"], ["Déjà en route", "Already on the way"], ["Pas de transport", "No transport"]] }];

export const STOPS = [["Nkondo", "her village"], ["Mbila HC12", "health centre"], ["Vanga Hospital", "30 km of dirt road"], ["Home with B1", "Nkondo"]];
export const CALL_STEP = 7;
// The core demo: the steps shown in the navigation. Steps in between (missed visit, nobody
// answers, discharge, the closing summary) still run in the background so the story holds together.
export const CORE = [0, 1, 3, 5, 6, 7, 8, 10];
export const nextStep = (ch) => CORE.find((i) => i > ch);
export const prevStep = (ch) => [...CORE].reverse().find((i) => i < ch);

// The draft state being changed. Only set inside run().
let S;
const fresh = () => ({ ch: 0, max: 0, msgs: [], feed: [], pass: [], level: "amber", stamp: "AMBER RISK", bands: false, form: null, call: null, ds: 0, sel: [], flags: {}, transport: "", res: {}, team: null, ward: 0, prep: [], signs: [], notes: [], online: true, outbox: null, chk: [false, false, false, false] });
const when = () => CH[S.ch].stamp;
const msg = (dir, fr, en, cls) => S.msgs.push({ dir, fr, en, cls, ch: S.ch, t: when() });
const feed = (who, fr, en, out) => S.feed.push({ who, fr, en, out: !!out, ch: S.ch, t: when() });
const pass = (a, b) => S.pass.push({ a, b, ch: S.ch });

export const CH = [
  { stamp: "Wk 14", wk: 14, at: 1, title: "First visit: Mado gets her ID",
    text: "Mado walks to Mbila Health Centre. Nurse Didier opens a paper Pregnancy Passport, writes HC12-0457 and sends one SMS. Her previous caesarean makes her amber: she should give birth at Vanga, where surgery is possible.",
    todo: "Mado has no phone, so hers stays quiet for now. Watch her passport and the network feed.",
    enter() {
      feed("Didier · HC12", "ENR HC12-0457 AGE32 G5P4 CS1 WK14 BP120/80", "Enrol: 32, 5th pregnancy, 1 previous caesarean, 14 weeks, BP 120/80.", 1);
      feed("2020 → Didier", "Amber: scarred uterus. Birth at Vanga, travel at 37 weeks. Next visit at 20 weeks.", "");
      pass("Wk 14", "ANC 1 · BP 120/80 · amber");
      feed("Pastor Matthieu", "Training done (level 2). Let's Talk session on Sunday after the service: cards 1 to 12.", "");
    } },
  { stamp: "Wk 14", wk: 14, at: 1, title: "She chooses who watches over her",
    text: "Mado names Pascal, her husband; Maman Thérèse, the midwife; and Esther, her sister-in-law, who shares her phone. They are told she needs extra care and what the plan is, not the medical reason. Her check-ins will arrive on Esther's phone, and Mado answers them herself.",
    todo: "Her first messages arrive on the phone.",
    enter() {
      msg("in", "Mado chose this phone. A short check-in will arrive here every evening.", "");
      msg("in", "Call 2020 (free) to hear the danger signs in Lingala.", "");
      feed("Pascal", "Mado needs extra care. Daily check-in. Danger sign: send ALERT 0457. Plan: Vanga at 37 weeks.", "");
      feed("Maman Thérèse", "0457 needs extra care. You are in her network. Plan: Vanga at 37 weeks.", "");
      pass("Network", "Household · village · HC12 and Vanga");
      feed("Papa Jean-Pierre", "0457 needs extra care. You are her community health worker. Danger signs and plan: Vanga at 37 weeks.", "");
      feed("Joseph", "Task only: transport may be needed for a woman in Nkondo from late January. Stay reachable.", "");
      feed("Fiston", "Task only: your sister may need blood at Vanga. Ready to give? Reply YES.", "");
      feed("Fiston → 2020", "YES", "Yes.", 1);
      feed("Mama Béatrice", "Task only: Mado may need help with her children.", "");
      feed("Chief Mbuta", "Task only: a family may need a second vehicle.", "");
    } },
  { stamp: "Wk 22", wk: 22, at: 0, title: "A missed visit doesn't go unseen",
    text: "Harvest kept Mado from her 20-week visit. The system notices and texts Maman Thérèse the ID, never the name. Thérèse visits, replies SEEN, and Mado is back at the health centre the next week.",
    todo: "Mostly behind the scenes. See the feed.",
    enter() {
      feed("Maman Thérèse", "Reminder: 0457 missed her 20-week visit. Please visit. Reply SEEN 0457.", "");
      feed("Thérèse → 2020", "SEEN 0457", "Home visit done.", 1);
      feed("Didier · HC12", "ANC HC12-0457 WK23 BP125/80", "Visit: 23 weeks, BP 125/80.", 1);
      msg("in", "Thank you for coming to HC12. Next visit: 28 weeks.", "");
      pass("Wk 20", "Missed ANC · seen at home");
      pass("Wk 23", "ANC 2 · BP 125/80 · all well");
    } },
  { stamp: "Wk 28 · 19:00", wk: 28, at: 0, title: "Every evening: one tap per question",
    text: "Every evening until she reaches Vanga, one short check-in arrives on Esther's phone: the danger signs on a single screen. No sign is one tap. Any sign adds at most three short questions. A no is logged but never treated as reassurance.",
    todo: "Answer for Mado on the phone. Answers stay on the phone, even with no signal, until she sends them. In the story she says no to everything; a yes shows you the alert path.",
    enter() {
      msg("in", "Good evening. Evening check-in, week 28. One screen: tick a sign, or tap No signs.", "");
      feed("Pastor Matthieu", "Topic of the month: heat. Drink 8 to 10 glasses of boiled water. Dizziness or fainting: cards 3 and 7, go to HC12.", "");
      feed("Pascal", "Same check-in by SMS; he answers with one number.", "");
      startForm("daily", DAILY());
    } },
  { stamp: "Wk 35 · 19:00", wk: 35, at: 0, title: "Nobody answers, so someone visits",
    text: "Esther took her phone to the market in Vanga and Pascal is out of signal in the fields. Six hours later the system stops waiting and asks Thérèse to visit. She finds no danger signs. Pascal confirms the neighbour's motorbike for the trip at 37 weeks.",
    todo: "Tonight's question sits unread. See who the system asks instead.",
    enter() {
      msg("in", "Good evening. Evening check-in, week 35.", "");
      msg("in", "Tonight, do you have any of these signs?", "");
      msg("sys", "No answer for 6 hours", "");
      feed("Maman Thérèse", "No answer for 6 hours. Please visit, then reply.", "");
      feed("Thérèse → 2020", "0457 0", "Visited: no danger signs.", 1);
      feed("Pascal", "Leaves for Vanga in 2 weeks. Transport ready?", "");
      feed("Pascal → 2020", "BIKE", "Motorbike.", 1);
      feed("Pastor Matthieu", "Nkondo this month: 9 of 10 check-ins answered. 3 birth plans without transport: discuss on Sunday.", "");
      feed("Matthieu → 2020", "DRIVERS BRIEFED", "Motorbike drivers briefed.", 1);
      S.transport = "neighbour's motorbike";
      pass("Wk 35", "Transport ready: neighbour's motorbike");
    } },
  { stamp: "Wk 36 · 02:10", wk: 36, at: 0, title: "Labour and bleeding: Mado raises the alarm",
    text: "A week before she was due to travel, Mado goes into labour at home. The pain doesn't come and go: it stays. There is bleeding. She doesn't wait for the evening check-in.",
    todo: "Press the red button, pick what she feels (bleeding and constant pain in the story) and answer offline. Then send: with no signal it waits and goes out the moment the phone reconnects.",
    gate: (s) => s.flags.done, ok: "Sent: everyone has the alert, and Vanga has her answers.",
    enter() { S.ds = 1; },
    autoplay: ["signs:1,2"] },
  { stamp: "Wk 36 · 03:00", wk: 36, at: 1, title: "Red: go straight to Vanga",
    text: "Didier is ready when they arrive, because the alert reached him an hour ago. Pulse 112, blood pressure falling, still bleeding. The triage engine adds her history: scar, labour, bleeding, shock. Red, possible uterine rupture. Refer now, and stop nowhere else.",
    todo: "Her passport turns red.",
    enter() {
      S.level = "red"; S.stamp = "RED"; S.prep = ["vitals", "compl", "doc"];
      msg("in", "Mado is at HC12. Red referral to Vanga. Leaving by motorbike now. Vanga has been told.", "", "urgent");
      feed("Didier · HC12", "URG HC12-0457 WK36 LABOUR BLEED+ PAIN+ P112 BP100/60", "Urgent: in labour, bleeding, constant pain, pulse 112, BP 100/60.", 1);
      feed("2020 → Didier", "Red. Refer to Vanga now. Checklist: IV line, passport, a blood donor relative, reply DEP.", "");
      feed("Didier → 2020", "DEP 0457 BIKE", "Departed by motorbike.", 1);
      pass("Wk 36 03:00", "HC12: labour, bleeding → Vanga");
    } },
  { stamp: "Wk 36 · 03:16", wk: 36, at: 1.5, title: "One call pages the whole team",
    text: "Pascal has no credit, so he flashes the free Vanga number: one ring, hang up. Vanga recognises his number from Mado's passport and calls back. His answer confirms she is really coming, and that is what pages the doctor, theatre, lab and neonatal team.",
    todo: "Answer Vanga's call on Pascal's phone and press 1.",
    gate: (s) => s.call && s.call.st === "done", ok: "Confirmed on the way. The team is paged.",
    enter() { S.call = { st: "ring" }; },
    autoplay: ["call:ans", "call:1"] },
  { stamp: "Wk 36 · 05:05", wk: 36, at: 2, title: "Born at Vanga, with her ID",
    text: "Mado arrives with her passport and nobody has to ask what happened: the team has read it. Emergency caesarean. Her son is born at 36 weeks, 2.3 kg. He gets a wristband with his mother's ID plus B1, so every medicine, feed and test is charted against it and he cannot be mixed up on a crowded ward. Mado survives.",
    todo: "Wristbands are written from the passport.",
    enter() {
      S.bands = true; S.stamp = "RED · VANGA"; S.ward = 0;
      if (S.team) S.team = S.team.map(() => 1);
      msg("in", "Vanga: Mado arrived at 05:05 and had surgery. Mother stable. Boy, 2.3 kg (B1).", "");
      feed("Vanga gateway", "Arrived 05:05. Caesarean. Baby B1, boy, 2.3 kg, neonatal corner.", "");
      feed("Didier · HC12", "Your referral arrived and had surgery. Mother stable.", "");
      pass("Wk 36 05:05", "Vanga: caesarean. Boy B1, 2.3 kg");
      feed("Pascal", "Mado had surgery and is stable. A boy, 2.3 kg. Stay near theatre.", "");
    } },
  { stamp: "Day 6", wk: null, at: 3, title: "Home, and the loop closes",
    text: "When Mado and her son leave Vanga, one SMS goes back to Mbila and to Maman Thérèse. The health centre that referred her learns the outcome, which today almost never happens, and Thérèse knows when to visit.",
    todo: "New check-ins will now ask about the baby too.",
    enter() {
      msg("in", "Welcome home, Mado and B1. Check-ins here on days 7, 14 and 42.", "");
      feed("Didier · HC12", "Discharged day 6. Mother stable, baby breastfeeding. Postnatal visit day 10.", "");
      feed("Maman Thérèse", "0457 and B1 are home. Please visit on day 8.", "");
      pass("Day 6", "Discharged: mother stable · B1 breastfeeding");
      feed("Pascal", "Mother and baby are home. Midwife visits day 8. Any problem: send ALERT 0457.", "");
      S.ward = WARD.length;
    } },
  { stamp: "Day 7", wk: null, at: 3, title: "Check-ins now ask about the baby too",
    text: "The same network keeps watching after the birth. Postnatal check-ins come on days 1, 2, 3, 7, 14 and 42, with questions about Mado's wound and about B1. A worrying answer sends Thérèse to the house the same day.",
    todo: "Answer the day-7 check-in offline, then send it.",
    enter() {
      msg("in", "Good morning Mado. Day-7 check-in, for you and B1.", "");
      startForm("post", POSTQ);
    } },
  { stamp: "Day 42", wk: null, at: 3, title: "Same emergency, different ending",
    text: "What changed for Mado was not the road or the hospital. Her information travelled faster than she did: amber from week 14, a missed visit and a missed check-in both caught, red flags reported in minutes, one health centre and straight to Vanga, the team paged two hours before she arrived, and the outcome sent home.",
    todo: "End of the journey. Use the numbered steps to revisit any moment.",
    enter() {
      msg("in", "Congratulations Mado. Pregnancy follow-up is complete. B1's vaccinations at HC12.", "");
      feed("Didier · HC12", "PNC D42 0457 + B1: ALL WELL. FOLLOW-UP CLOSED", "Day-42 visit: all well. Passport follow-up closed.", 1);
      pass("Day 42", "Final postnatal visit · mother and B1 well");
      feed("Pastor Matthieu", "Nkondo this month: 1 red referral, at Vanga in under 2 hours. Thanks to the families. Next topic: breastfeeding.", "");
    } },
];

function startForm(kind, qs, extra) {
  S.form = { kind, i: 0, qs, yes: [], dep: false, notes: [], bad: [], from: S.msgs.length, ...extra };
  ask();
}
// Questions go out as SMS menus: numbered options, she replies with digits.
function ask() {
  const f = S.form, q = f.qs[f.i];
  if (q.multi) {
    const ids = q.ids || q.opts.map((_, i) => i + 1);
    msg("in", `CHECK 0457: ${q.en} ${ids.map((id, i) => `${id} ${q.short[i]}`).join(" ")}. ${q.none[1]}: 0`,
      `${q.en} Reply with the numbers, or 0 for none.`);
  } else {
    msg("in", `${q.en} ${q.opts.map((o, k) => `${k + 1} ${o[1]}`).join(" ")}`, "");
  }
}
function alarm(signs, real) {
  const fr = signs.map((n) => SIGNS[n - 1][0]).join(", ");
  const en = signs.map((n) => SIGNS[n - 1][1].toLowerCase()).join(", ");
  msg("in", "Leave now for HC12. Pascal, the nurse and Vanga have been told.", "", "urgent");
  const [actFr, actEn] = actText(signs[0]);
  msg("in", actEn, "", "act");
  msg("in", "2020 calls you back: first aid in Lingala on the way.", "");
  feed("Pascal", "Leave now for HC12. Lie her down, keep her warm, bring the passport.", "");
  feed("Pascal", "Your role (companion card): listen to her, stay calm with her. One practical step: the motorbike and the passport, now.", "");
  feed("Maman Thérèse", `Urgent: ${en}. Go to her, help her leave.`, "");
  feed("Didier · HC12", `Network alert: ${en}. Prepare the referral.`, "");
  feed("Vanga gateway", "Red alert. Expected, not yet confirmed. Midwife on standby.", "");
  if (real) {
    S.flags.alert = true; S.signs = signs;
    // Village helpers: their task only, never the medical reason.
    feed("Papa Jean-Pierre", `Urgent: ${en}. Go to her, first aid while transport comes.`, "");
    feed("Joseph", "Be ready: transport now, Nkondo, Pascal's house. Going to HC12.", "");
    feed("Joseph → 2020", "ON MY WAY", "On my way.", 1);
    feed("Fiston", "Go to Vanga now to give blood. Pascal is expecting you.", "");
    feed("Mama Béatrice", "Mado needs help tonight: the children.", "");
    feed("Chief Mbuta", "Transport under way (Joseph). Stand by in case a second vehicle is needed.", "");
    feed("Pastor Matthieu", "Vanga may need back-up blood donors. Alert the list.", "");
  }
}
// Answer a tick-box screen with the 1-based numbers of the ticked options (empty = none).
function answerMulti(list) {
  const f = S.form, q = f.qs[f.i], picked = list.map((n) => q.opts[n - 1]);
  const ids = q.ids || q.opts.map((_, i) => i + 1);
  msg("out", "0457 " + (list.length ? list.map((n) => ids[n - 1]).join(" ") : "0"), picked.length ? picked.map((o) => o[1]).join(", ") : q.none[1]);
  S.msgs[S.msgs.length - 1].pending = true;
  S.sel = [];
  if (q.multi === "signs" && list.length) {
    f.yes = list.map((n) => q.ids[n - 1]);
    list = f.yes;
    f.dep = true;
    f.qs.push(...pickFU(list), ...DEP_SHORT);
    msg("in", `${f.qs.length - 1} more short questions, reply with one digit.`, "");
  }
  if (q.multi === "post") { f.bad = picked; f.notes = picked.map((o) => o[1]); }
  f.i++;
  if (f.i < f.qs.length) return ask();
  S.form = null;
  S.outbox = f;
  msg("sys", "Answers saved on this phone, not sent yet", "");
}
function answer(k) {
  const f = S.form;
  if (!f) return;
  const q = f.qs[f.i], o = q.opts[k];
  msg("out", String(k + 1), o[1]);
  S.msgs[S.msgs.length - 1].pending = true;
  if (q.sign) {
    if (o[2]) {
      f.yes.push(q.sign);
      f.qs.splice(f.i + 1, 0, ...FU[q.sign]);
      if (f.yes.length === 1)
        msg("in", "A few more questions. Everything is sent together at the end.", "");
    }
  } else {
    f.notes.push(`${q.en} ${o[1]}`);
    if (q.bad === k) f.bad.push([q.fr, q.en]);
  }
  f.i++;
  if (f.i < f.qs.length) return ask();
  if (f.yes.length && !f.dep) {
    f.dep = true;
    f.qs.push(...DEP_SHORT);
    return ask();
  }
  S.form = null;
  S.outbox = f;
  msg("sys", "Answers saved on this phone, not sent yet", "");
}
// Send the finished questionnaire. Offline, it waits in the outbox and goes when the signal returns.
function send() {
  const f = S.outbox;
  if (!f) return;
  if (!S.online) {
    if (!f.queued) msg("sys", "No signal: sends automatically when the signal returns", "");
    f.queued = true;
    return;
  }
  S.outbox = null;
  S.msgs.forEach((m, i) => { if (i >= f.from && m.dir === "out") m.pending = false; });
  msg("sys", "Sent to Pascal, Thérèse, Didier and Vanga", "");
  if (f.kind !== "post" && f.yes.length) alarm(f.yes, f.kind === "danger");
  deliver(f);
}
function deliver(f) {
  if (f.kind === "post") {
    if (f.bad.length) {
      msg("in", "Thank you. Thérèse will visit today. If it gets worse, go to HC12.", "");
      feed("Maman Thérèse", `Day-7 check-in flagged: ${f.bad.map((b) => b[1]).join(" ")} Please visit today.`, "");
      feed("Didier · HC12", "Day-7 check-in flagged. Midwife sent.", "");
      pass("Day 7", "Check-in: needs a look → Thérèse visits");
    } else {
      msg("in", "Thank you. Visit HC12 on day 10. Worried? Go to the health centre.", "");
      pass("Day 7", "SMS check-in · all well");
    }
    return;
  }
  if (!f.yes.length) {
    msg("in", "Thank you Mado. No signs tonight. If you are worried, go to the health centre.", "");
    feed("Vanga gateway", "Logged: no signs. Next check-in tomorrow.", "");
    return;
  }
  msg("in", "Thank you Mado. Vanga has your answers. Keep the passport with you.", "");
  feed("Vanga gateway", `0457 details from her phone: signs ${f.yes.join(" ")}. ${f.notes.join(" · ")}`, "");
  if (f.kind === "danger") { S.flags.done = true; S.notes = f.notes; }
}

// Actions recorded per step so the journey can be replayed when going back or jumping.
function apply(a) {
  const [k, v] = a.split(":");
  if (k === "a") answer(+v);
  else if (k === "m") answerMulti(v ? v.split(",").map(Number) : []);
  else if (k === "signs") {
    const sg = v.split(",").map(Number);
    S.ds = 0; S.sel = [];
    const from = S.msgs.length;
    msg("out", `ALERT 0457 ${sg.join(" ")}`, sg.map((n) => SIGNS[n - 1][1]).join(", "));
    S.msgs[from].pending = true;
    msg("in", "Received. 3 short questions for Vanga, reply with one digit.", "");
    startForm("danger", pickFU(sg).concat(DEP_SHORT), { yes: sg, dep: true, from });
  } else if (k === "pascal") {
    S.flags.p = S.ch;
    if (v === "0") {
      feed("Pascal → 2020", "0457 0", "None.", 1);
      feed("Pascal", "Thank you. Next check-in tomorrow.", "");
    } else {
      feed("Pascal → 2020", "0457 " + v, `Sign ${v}: ${SIGNS[+v - 1][1].toLowerCase()}.`, 1);
      alarm([+v], false);
    }
  } else if (k === "chk") {
    S.chk[+v] = !S.chk[+v];
  } else if (k === "send") send();
  else if (k === "net") {
    S.online = v === "1";
    if (S.online && S.outbox && S.outbox.queued) send();
  } else if (k === "call") {
    if (v === "ans") S.call.st = "menu";
    else {
      const yes = v === "1";
      S.call = { st: "done", yes };
      feed("Vanga gateway", yes ? "0457 CONFIRMED on the way 03:16. Arriving ~05:00. Team paged." : "0457: not confirmed by call. HC12 DEP counts. Team paged.", "");
      feed("On-call doctor", "Code red. Arriving about 05:00. Possible uterine rupture. Theatre and blood.", "");
      S.team = TEAM.map(() => 0);
      S.prep = [...S.prep, "senior", "ot", "otteam"];
    }
  } else if (k === "ok") {
    S.team[+v] = 1;
    feed(`${TEAM[+v][1]} → 2020`, "OK", `${TEAM[+v][1]}: ready.`, 1);
  } else if (k === "ward") {
    S.ward = Math.min(S.ward + 1, WARD.length);
  }
}
// A gated step skipped over (e.g. by jumping ahead) is completed with the story's own answers.
function autocomplete(i) {
  const c = CH[i];
  if (!c.gate || c.gate(S)) return;
  (c.autoplay || []).forEach(apply);
  while (S.form) { const q = S.form.qs[S.form.i]; if (q.multi) answerMulti([]); else answer(0); }
  if (S.outbox) { S.online = true; send(); }
}
function enterStep(i) {
  S.ch = i; S.form = null; S.ds = 0; S.sel = []; S.outbox = null;
  if (i !== CALL_STEP) S.call = null;
  CH[i].enter();
}

const clone = (x) => structuredClone(x);

export const initial = () => { S = fresh(); enterStep(0); return S; };
export const canNext = (s) => { const c = CH[s.ch]; return nextStep(s.ch) !== undefined && (!c.gate || !!c.gate(s)); };

export function reducer(state, action) {
  switch (action.type) {
    case "act": {
      S = clone(state);
      (S.res[S.ch] = S.res[S.ch] || []).push(action.a);
      apply(action.a);
      return S;
    }
    case "go": {
      const n = action.n, res = state.res, max = Math.max(state.max, n);
      S = fresh();
      for (let i = 0; i <= n; i++) {
        enterStep(i);
        if (i < n) { (res[i] || []).forEach(apply); autocomplete(i); }
      }
      S.res = {};
      for (const k in res) if (+k !== n) S.res[k] = res[k];
      S.max = max;
      return S;
    }
    case "dangerButton": return { ...state, ds: 2 };
    case "toggleSign": {
      const n = action.n, sel = state.sel.includes(n) ? state.sel.filter((x) => x !== n) : [...state.sel, n].sort();
      return { ...state, sel };
    }
    case "prefillSigns":
      if (state.ch !== 5 || state.form || state.outbox) return state;
      return { ...state, ds: 2, sel: [...action.signs].sort() };
    case "restart": return initial();
    default: return state;
  }
}
