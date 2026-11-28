// Content from the team's journey map, persona and Vanga ward flowchart (team images, 28 Nov).

// The 8 journey-map stages, and which stage each of the 12 simulator steps belongs to.
export const STAGES = [
  { gap: "Her history and plan have no ID to travel with.", does: "One ID per woman, issued and risk-scored by SMS. No national ID or phone needed." },
  { gap: "Today she would simply drop out of sight.", does: "Missed-visit rule for amber women alerts the local midwife, with ID only, no name." },
  { gap: "The family may not know the signs mean move now, or who to tell.", does: "Picture card and free number let family and midwife start the chain." },
  { gap: "Without her history, today's signs may not read as red, and she could stop at another centre.", does: "Triage engine combines today's signs with history. “DEP” starts the clock for Vanga." },
  { gap: "Vanga hears of her only when she arrives, with theatre and blood not yet ready.", does: "Gateway phone and paging get theatre and blood ready before arrival." },
  { gap: "Time goes on asking what happened before treatment starts.", does: "Passport plus ID wristband keep mother and baby identifiable, with no lost time." },
  { gap: "The health centre that referred her almost never learns the outcome.", does: "Closing SMS tells the referrer and the midwife the outcome." },
  { gap: "Managers cannot see which centres refer late or where women get stuck.", does: "Anonymised SMS data shows where to send a motorbike, training or supplies next." },
];
export const STEP_STAGE = [0, 0, 1, 2, 1, 2, 3, 4, 5, 6, 6, 7];

// How Mado feels at each step (0 = worst, 1 = most at ease). Inferred from the scenario.
export const FEEL = [
  [0.72, "Reassured. She has an ID and a plan, and needed no phone."],
  [0.76, "Supported. Three people she trusts know her plan."],
  [0.58, "Pulled between harvest and care, yet still seen by someone she knows."],
  [0.68, "Settled into a routine: a minute each evening, and someone is listening."],
  [0.62, "Busy and out of reach, but someone still checks on her."],
  [0.3, "Frightened. The pain does not ease and she is bleeding."],
  [0.2, "Lowest point. Shock signs, and every minute counts."],
  [0.4, "Out of her hands, but people ahead are getting ready."],
  [0.52, "Relief and fear together: surgery, and a small baby."],
  [0.86, "Safe, and followed home by people who know her story."],
  [0.84, "Watched over at home, for herself and for B1."],
  [0.9, "Recovered, with a son who is growing."],
];

export const PERSONA = {
  facts: [["Age", "32"], ["Home", "Nkondo village, about 30 km of dirt road from Vanga"], ["Family", "Four children and her husband Pascal"], ["Phone", "None of her own; Pascal has a basic phone"], ["Passport ID", "HC12-0457"]],
  cards: [
    ["Her situation", ["Fifth pregnancy, with one previous caesarean, so a scarred uterus.", "Safest to give birth at Vanga, where surgery is possible.", "Harvest can keep her in the fields and away from clinic visits."]],
    ["Her people", ["Maman Thérèse, the traditional midwife in Nkondo.", "Didier, nurse at Mbila Health Centre (HC12).", "Pascal, her husband, who holds the family's basic phone.", "A neighbour with a motorbike."]],
    ["What she needs", ["A care plan that travels with her, not one that lives in a single nurse's head.", "To be recognised without a national ID or a phone.", "Someone to notice if she slips away from care.", "Her family able to raise the alarm fast."]],
    ["What gets in her way", ["Distance: 30 km of dirt road to the hospital.", "No phone of her own.", "Seasonal farm work competes with visits.", "Emergencies that move faster than a journey can."]],
  ],
};

// Vanga Hospital's perspective on each step.
export const VANGA = [
  { title: "A new name in Vanga's registry", text: "Didier's SMS creates HC12-0457 in the shared registry. Vanga can see an amber woman whose birth is planned here at 37 weeks, months before she arrives." },
  { title: "Her network is on file", text: "Her record now lists who to reach: Pascal's basic phone, Esther's phone and Maman Thérèse. Those numbers are how Vanga will recognise a call about her later." },
  { title: "A missed visit, followed up", text: "The missed-visit rule fires and is closed by Thérèse's SEEN reply and the 23-week visit. The registry shows her back on track without anyone at the hospital lifting a finger." },
  { title: "Check-ins arrive every evening", text: "Each evening's answers land in her record. A no to everything is logged, never treated as reassurance." },
  { title: "Silence is treated as a signal", text: "An unanswered check-in escalates on its own: midwife at 6 hours, nurse after that. Transport for the 37-week trip is confirmed." },
  { title: "Red alert before she leaves home", text: "Mado's own report reaches the gateway at Vanga while she is still in Nkondo. The midwife goes on standby; the full team waits for confirmation she is really coming." },
  { title: "The referral arrives before she does", text: "Didier's urgent SMS adds vitals to her history. The gateway builds a one-screen arrival summary: scar, labour, bleeding, signs of shock. Possible uterine rupture." },
  { title: "Confirmed: page the whole team", text: "The family's callback confirms she is on the way, and that pages the on-call doctor, theatre nurse, lab and neonatal corner. Theatre opens and blood is prepared while she is still on the road.", todo: "Record each team member's OK on the gateway." },
  { title: "Through the ward without waiting", text: "This is Vanga's own maternity pathway. Decisions that usually happen one after another after a woman arrives were already taken before Mado reached the door.", todo: "Walk Mado through Vanga's pathway with “Next on the ward”." },
  { title: "The outcome goes back", text: "On discharge one SMS goes to the referring health centre and to the midwife. Vanga closes the loop instead of losing her at the door." },
  { title: "Followed after discharge", text: "Postnatal check-ins keep coming through the gateway. A worrying answer sends the midwife first, and Vanga only if needed." },
  { title: "Managers see where the system is slow", text: "Every SMS in Mado's journey is also a data point. Without names, they become a monthly report showing which health centres refer late and where women get stuck." },
];

export const TEAM = [["Dr de garde", "On-call doctor"], ["Infirmier bloc", "Theatre nurse"], ["Labo / sang", "Lab and blood"], ["Coin néonatal", "Neonatal corner"]];

// Vanga's maternity pathway, Mado's route through it. `alt` is the branch she did not take.
export const WARD = [
  { id: "arrive", kind: "start", label: "Woman arrives" },
  { id: "admit", label: "Admission to labour room", who: "Midwives, nurses" },
  { id: "vitals", label: "Vitals and main complaint", who: "BP, HR, RR, temp, SpO₂, FHR, bleeding" },
  { id: "triage", label: "Triage", who: "Quick evaluation of maternal vitals, main complaint and foetal wellbeing" },
  { id: "compl", kind: "q", label: "Complications?", ans: "Yes", alt: "No → continue monitoring → normal delivery" },
  { id: "doc", kind: "q", label: "Call the doctor?", ans: "Yes", alt: "No → situation managed by nurses" },
  { id: "jr", label: "Junior doctor clinical evaluation" },
  { id: "senior", kind: "q", label: "Call senior doctor for evaluation?", ans: "Yes, for the final decision", alt: "No → decision made by the junior doctor" },
  { id: "ot", kind: "q", label: "Operating theatre?", ans: "Yes", alt: "No → normal or vaginal delivery" },
  { id: "otteam", label: "Call the OT team" },
  { id: "cs", label: "Caesarean section" },
  { id: "pp", kind: "end", label: "Post-partum monitoring" },
];

// Illustrative monthly figures, from the original walkthrough page.
export const MONTH = {
  tiles: [["412", "pregnancies with a passport"], ["96", "amber or red"], ["27 of 31", "missed visits followed up"], ["86%", "check-ins answered by the woman"], ["19", "red-flag alerts from networks"], ["11 of 14", "red referrals confirmed by call"], ["2 h 05", "median alert to arrival"]],
  bars: [["HC12", 110], ["HC07", 90], ["HC21", 230], ["HC33", 130], ["HC40", 195]],
};

// Pascal, Mado's husband and emergency contact, on his basic phone.
export const CONTACT = [
  { title: "Nothing yet for Pascal", text: "Mado's first visit happens without him. The plan is written in her passport, and his phone stays quiet until she names him.", todo: "Pascal's phone is quiet for now." },
  { title: "Pascal is asked to help", text: "Mado names Pascal. He gets one SMS: she needs extra care, there is a daily check-in, how to raise the alarm, and the plan. He is not told the medical reason; Mado decided that.", todo: "Read his first SMS." },
  { title: "Not his turn", text: "The missed-visit reminder goes to Maman Thérèse, not to Pascal. Each contact gets only what their role needs.", todo: "Nothing for Pascal at this step." },
  { title: "His evening SMS", text: "Pascal gets the same check-in by SMS on his basic phone, no data needed. He answers with one short code: 0457 0 for no sign, or the sign numbers from the card.", todo: "Reply from Pascal's keypad." },
  { title: "Transport, two weeks ahead", text: "Pascal is out of signal in the fields, so Thérèse is asked to visit instead. Back in range, he gets a reminder about the trip at 37 weeks and replies BIKE: the neighbour's motorbike.", todo: "See his transport reply." },
  { title: "Act and go, at night", text: "When Mado's answers go out, Pascal's phone gets the act-and-go message: leave now, lie her down, keep her warm, bring the passport. The motorbike he arranged last week is at the door.",
    todo: (s) => (s.flags.alert ? "The act-and-go message has arrived." : "Nothing arrives until Mado sends her answers. Switch to Mado's view to send them."), wait: "Mado's answers" },
  { title: "The motorbike leaves HC12", text: "Pascal rides with Mado and the passport. He is also the relative who can give blood. Didier sends DEP so Vanga knows the clock has started.", todo: "He follows Didier's instructions." },
  { title: "His call pages the team", text: "No credit: Pascal flashes the free Vanga number, one ring and hang up. Vanga calls back; pressing 1 confirms Mado is coming, and that pages the whole team.", todo: "Answer Vanga's call and press 1." },
  { title: "Waiting outside theatre", text: "Pascal waits as the team operates. One SMS tells him Mado is stable and their son is born, 2.3 kg.", todo: "Good news arrives by SMS." },
  { title: "Home with B1", text: "Pascal gets a short note: mother and baby are home, Thérèse visits on day 8, and how to raise the alarm if anything changes.", todo: "Read the discharge note." },
  { title: "Watching at home", text: "Postnatal check-ins come by SMS to Esther's phone, where Mado answers. Pascal hears only if something needs him to act.", todo: "His phone stays quiet unless he is needed." },
  { title: "Pascal's part, start to finish", text: "A handful of SMS and one free call. He never needed credit, data or a smartphone, and he always knew what to do next.", todo: "End of the journey." },
];

// Mbila Health Centre (HC12), through nurse Didier.
export const HC = [
  { title: "Enrolment in one SMS", text: "Didier writes HC12-0457 in a new paper passport and sends one SMS from his basic phone. The triage engine replies in seconds: amber, scarred uterus, birth at Vanga, travel at 37 weeks.", todo: "See his SMS and the engine's reasons." },
  { title: "Consent and contacts", text: "Didier asks Mado who should watch over her and what they may be told. Her three contacts go into her record with her agreement.", todo: "Her network is now on the register." },
  { title: "The missed visit comes back to him", text: "The system flags 0457 at 20 weeks and asks Maman Thérèse to visit first. At 23 weeks Didier logs the visit: still amber, next at 28.", todo: "Watch the register update." },
  { title: "Check-ins he does not have to chase", text: "Evening check-ins run without Didier. He only hears about a woman when something needs him.", todo: "Nothing for Didier tonight." },
  { title: "Second in the escalation chain", text: "If Thérèse had not answered within 6 hours, Didier would have been next. Tonight she did, so his phone stays quiet.", todo: "Nothing for Didier tonight." },
  { title: "Alert before she arrives", text: "Mado's answers reach Didier as a network alert with her signs and her history. He is ready when the motorbike pulls in.",
    todo: (s) => (s.flags.alert ? "The network alert has arrived." : "Nothing yet: Mado's answers are still on her phone. Switch to Mado's view to send them."), wait: "Mado's answers" },
  { title: "Triage turns red", text: "Pulse 112, blood pressure falling, still bleeding. His URG SMS plus her history make the engine say red, possible uterine rupture: refer now, stop nowhere else.", todo: "Tick the departure checklist before the motorbike leaves." },
  { title: "The clock has started", text: "Didier's DEP told Vanga she has left. If the family's call never comes, his DEP is what pages the team.", todo: "Waiting on the family's confirmation call.", wait: "the family's call" },
  { title: "The outcome comes back", text: "Vanga texts Didier that his referral arrived and had surgery. Today, the referring centre almost never hears what happened.", todo: "Read Vanga's SMS." },
  { title: "Discharge note", text: "SORTIE: caesarean, mother stable, B1 breastfeeding. A postnatal visit is booked at HC12 on day 10.", todo: "The register shows her follow-up." },
  { title: "Flags from home", text: "A worrying postnatal answer reaches Didier and Thérèse together. Otherwise he simply expects her on day 10.", todo: "Watch for flags from her day-7 check-in." },
  { title: "His centre in the monthly report", text: "HC12's median referral-to-arrival time, 1 h 50, sits in the health-zone report beside slower centres.", todo: "End of the journey." },
];

export const CHECKLIST = [["Voie veineuse posée", "IV line in"], ["Passeport avec elle", "Passport goes with her"], ["Accompagnant donneur", "A relative who can give blood"], ["DEP envoyé", "DEP sent to Vanga"]];

// Other women on the HC12 register (sample).
export const HC_WOMEN = [
  ["HC12-0458", "Josée Mbuyi", 19, "green", "Next visit wk 20"],
  ["HC12-0461", "Rose Ilunga", 26, "amber", "Age 38 · next visit wk 28"],
  ["HC12-0463", "Clarisse Kabeya", 12, "green", "Next visit wk 20"],
];

// MamaFil training cascade (team's training sheet, 28 Nov). Session lengths are suggested.
export const TRAINING = [
  { n: 1, who: "Health-centre nurses", sub: "Head and antenatal nurses from the 50 health centres", when: "1 day at Vanga", lead: "Led by Vanga clinicians", tone: "nurse", view: "hc",
    learn: ["The red, amber, green decision tree, and when clinical judgement overrides it", "Registering women on the tablet: passport, ID and SMS consent", "Referrals by tablet or SMS code, with the departure checklist", "Answering family alerts and closing missed-visit loops", "Privacy: IDs only, never names or diagnoses", "Teaching local leaders with the Let's Talk cards"],
    practise: "Play Mado's journey as Didier at Mbila HC12" },
  { n: 2, who: "Community leaders and health workers", sub: "Community health workers, traditional midwives, pastors, priests, village chiefs; a short briefing for motorbike drivers", when: "Half a day", lead: "At the health centre", tone: "leader", view: "contact",
    learn: ["The danger signs and the three colours", "Running a Let's Talk session: ask and explain, act, companion role", "Replying “SEEN” after a visit and acting on birth-plan gaps", "Helping families build a birth plan: transport, money, blood donor, companion", "Emergency role-play of Mado's night"],
    practise: "Role-play Mado's night as her companion" },
  { n: 3, who: "Women and families", sub: "Pregnant women, husbands and mothers-in-law", when: "45 minutes", lead: "After a church service or village meeting", tone: "family", view: "mado",
    learn: [["Know the signs", "The danger signs, taught with the cards and families' own stories"], ["Use the SMS", "Answer check-ins with one number, and send a number for danger at any time"], ["Plan ahead", "Make the birth plan before labour, especially for amber women"]],
    practise: "Live Mado's journey on her phone" },
];
export const KEEP_GOING = [["Every month", "Leaders get one topic by SMS to share, then their village's results"], ["Every 3 months", "Nurses run a refresher for leaders and health workers"], ["On the dashboard", "Slow referrals and missed visits show where training needs repeating"]];

import { MAP } from "./network.js";

// The care network view: one person at a time, picked from the map or a dropdown.
// Pascal's step texts are CONTACT above; Thérèse and the community leader have their own.
const T = (title, text, todo) => ({ title, text, todo: todo || "See her SMS on the phone." });
const L = (title, text, todo) => ({ title, text, todo: todo || "See his SMS on the phone." });
export const NETWORK = {
  pascal: { name: "Pascal", label: "Pascal · husband", sub: "Mado's husband · basic phone, no data", whos: ["Pascal", "Pascal → 2020"], focus: "companion",
    cardsSub: "Stapled inside the passport. As her companion, Pascal's part of each card is the Companion role." },
  therese: { name: "Maman Thérèse", label: "Maman Thérèse · midwife", sub: "Traditional midwife, Nkondo · basic phone", whos: ["Maman Thérèse", "Thérèse → 2020"], focus: "act",
    cardsSub: "Thérèse checks the card when she visits and acts on it: the Act part is hers.",
    holds: (s) => [["Named in Mado's network, with her consent", s.ch >= 1], ["Her own paper list matching IDs to women", s.ch >= 1], ["Home visit after the missed 20-week visit", s.ch >= 2], ["Called in when a check-in goes unanswered", s.ch >= 4], ["Day-8 home visit after the birth", s.ch >= 9]],
    texts: [
      T("Not involved yet", "Mado's first visit is at the health centre. Thérèse is asked to help only once Mado names her.", "Her phone is quiet for now."),
      T("Named in Mado's network", "Thérèse gets one SMS: 0457 needs extra care, and the plan. She keeps a paper list that matches IDs to women, so no SMS ever carries a name."),
      T("A home visit after a missed visit", "The system texts Thérèse the ID only. She walks to Mado's house, replies SEEN 0457, and Mado is back at HC12 the next week."),
      T("Called in only when needed", "Thérèse looks after many women, so she is not asked every evening. Check-ins go to Mado and Pascal.", "Nothing for Thérèse tonight."),
      T("Nobody answers, so she visits", "After 6 hours without an answer the system asks Thérèse to go and see Mado. She finds no danger signs and replies 0457 0."),
      { title: "Urgent: go to her", text: "When Mado's answers go out, Thérèse gets the signs and goes to help her leave.", todo: (s) => (s.flags.alert ? "Her urgent SMS has arrived." : "Nothing arrives until Mado sends her answers. Switch to Mado's view to send them.") },
      T("She helps them leave", "Thérèse helps get Mado onto the motorbike and makes sure the passport goes with her.", "Nothing new on her phone."),
      T("Back in the village", "The team at Vanga takes over. Thérèse's next task comes when mother and baby come home.", "Nothing new on her phone."),
      T("News from Vanga", "She hears the good news through Pascal. Her next SMS comes at discharge.", "Nothing new on her phone."),
      T("A home visit on day 8", "When Mado and B1 come home, Thérèse is asked to visit on day 8 and reply SEEN."),
      T("First to go if something is wrong", "A worrying postnatal answer sends Thérèse to the house the same day, before anyone needs the road to Vanga.", "Her phone only rings if Mado flags a worry."),
      T("Her part, start to finish", "A few SMS, two home visits and one night's help. Her paper list and the passport always used the same ID.", "End of the journey."),
    ] },
};

// Everyone else on the team's community network map, with generic step texts built from
// their job on the map and the SMS that reach them at each step.
export const MAP_KEY = { P: "pascal", T: "therese", E: "esther", N: "nsimba", J: "jp", M: "joseph", F: "fiston", B: "beatrice", C: "chef", R: "matthieu" };
for (const n of MAP) {
  const key = MAP_KEY[n.id];
  if (!key) continue;
  const first = n.name.split(" ").slice(-1)[0] === "Thérèse" ? "Thérèse" : n.name.replace(/^(Mama|Maman|Papa|Chief|Pastor) /, "");
  const base = NETWORK[key] || {};
  NETWORK[key] = {
    name: n.name, label: `${n.name} · ${n.role.split(",")[0].toLowerCase()}`, sub: `${n.role} · ${n.phone}`,
    whos: [n.name, `${first} → 2020`], focus: n.told.startsWith("Full") ? "act" : "companion", map: n,
    cardsSub: n.told.startsWith("Full") ? `${n.name} is told the danger signs and the plan.` : `${n.name} is told only the task, never the medical reason. The cards are for the people who are told everything.`,
    holds: (s) => [[`Phone: ${n.phone}`, true], [`Told: ${n.told}`, true], [`Does: ${n.does}`, true]],
    textFor: (s) => {
      const now = s.feed.filter((f) => f.ch === s.ch && (f.who === n.name || f.who === `${first} → 2020`));
      return now.length
        ? { title: `A message reaches ${first}`, text: `${n.role}. ${n.does}.`, todo: "See the SMS on the phone." }
        : { title: `${first} stands by`, text: `${n.role}. Told: ${n.told.toLowerCase()}. Job: ${n.does}.`, todo: n.phone.startsWith("No phone") ? "No phone: reached through Esther, by word of mouth." : "Nothing new on this phone at this step." };
    },
    ...base,
  };
}
