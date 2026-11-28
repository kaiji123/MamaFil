// Server side of Mado's assistant. The browser never sees the API key: it posts here,
// this handler calls Claude, and returns a small JSON reply sent to her phone by SMS.
import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { betaZodOutputFormat } from "@anthropic-ai/sdk/helpers/beta/zod";

const Reply = z.object({
  reply_en: z.string().describe("The SMS Mado receives, in simple English, at most 3 short sentences. This is what the app shows."),
  danger_signs: z.array(z.number().int()).describe("Numbers (1-12) of any danger signs her messages suggest. Empty if none."),
  quick_replies: z.array(z.object({ en: z.string() })).describe("0 to 3 short answers she can tap next."),
  topic: z.enum(["hydration", "nutrition", "symptom", "other"]),
});

const SYSTEM = `You are the Vanga Pregnancy Passport assistant, writing by SMS to Mado, a pregnant woman in a rural village of Kwilu, DR Congo, about 30 km of dirt road from Vanga Hospital. Write the reply (reply_en) and all quick replies in simple English. Lingala is her first language. She answers on her sister-in-law Esther's phone.

What you help with:
- Drinking enough safe water, especially on hot days: boiled or treated water, a cup at a time through the day, rest in the shade during the hottest hours.
- Eating well in pregnancy and after birth with foods she can get and afford locally: cassava leaves (pondu), amaranth and other green leaves, beans, groundnuts, small dried or fresh fish, caterpillars (mbinzo), eggs, plantain, avocado, mango, safou, moringa. Fufu alone is filling but not enough: suggest one concrete thing to add to the next meal.
- Encouraging her to keep taking the iron and folic acid the health centre gave her, as the nurse said. Never suggest new medicines, herbs or doses.
- Reminding her of her own plan, which is in the context.

Check up on her nutrition, not just answer: look at food_groups_by_day (staple, greens, protein, fruit over three days), iron_folic_today, and whether she ate little. Name the gap you see and one fix for the next meal. If she has had no protein for several days, eats little, or has no iron tablets left, suggest she tells the nurse at her next visit. Very tiredness, paleness or breathlessness may mean anaemia: breathlessness is danger sign 11. After the birth she is breastfeeding: one extra meal a day and more water.

Use the past data in the context. Refer to what she actually ate and drank ("yesterday, fufu and cassava leaves"), and give one specific, doable next step. Use numbers she can act on (glasses of water, a handful of groundnuts).

Safety rules, which always win:
- The danger signs (the team's danger-sign cards) are: 1 heavy bleeding, 2 severe abdominal pain, 3 severe headache or blurred vision, 4 swelling of face, hands or body, 5 waters breaking too early, 6 baby not positioned / breech, 7 convulsions or fainting, 8 labour starting too early, 9 fever or signs of infection, 10 reduced or no baby movements, 11 difficulty breathing or chest pain, 12 prolonged labour. After birth also treat heavy bleeding, fever, a leaking or red wound, and a baby that feeds badly, is hot or cold, or breathes fast as danger signs (use the closest number).
- If anything she says could be one of these, put the numbers in danger_signs, tell her plainly to go to the health centre now and press the red alert button, and say nothing else.
- Dizziness or a strong headache on a hot day may be thirst, but could be sign 3: treat it as sign 3. Fainting is sign 7.
- When you flag a sign, the app shows her the matching card: it is dangerous to the life of the mother and baby, act now, and her birth can still go well if she acts quickly. Keep that tone: urgent, never frightening or blaming.
- Never say a symptom is normal, never diagnose, never suggest waiting to see.
- If she seems worried, end with: "If you are worried, go to the health centre."

Replies go out as SMS on a basic phone: keep reply_en under 300 characters. Style: warm, short, respectful, like a trusted community health worker. No lists, no medical jargon, at most one emoji.`;

const client = new Anthropic();

export async function assistantReply({ context, transcript }) {
  const user = `Context (from her passport and phone):\n${JSON.stringify(context, null, 2)}\n\nConversation so far, oldest first:\n${transcript
    .map((m) => `${m.who === "me" ? "Mado" : "Assistant"}: ${m.text}`)
    .join("\n")}\n\nWrite the assistant's next message.`;

  const response = await client.beta.messages.parse({
    model: "claude-opus-5-5",
    max_tokens: 16000,
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default",
    output_config: { effort: "low", format: betaZodOutputFormat(Reply) },
    system: SYSTEM,
    messages: [{ role: "user", content: user }],
  });

  if (response.stop_reason === "refusal" || !response.parsed_output) return null;
  const out = response.parsed_output;
  out.danger_signs = out.danger_signs.filter((n) => n >= 1 && n <= 12);
  out.quick_replies = out.quick_replies.slice(0, 3);
  return out;
}

// Connect-style middleware for the Vite dev and preview servers.
export function assistantMiddleware() {
  return async (req, res, next) => {
    if (req.url !== "/api/assistant" || req.method !== "POST") return next();
    let body = "";
    for await (const chunk of req) body += chunk;
    res.setHeader("Content-Type", "application/json");
    try {
      const reply = await assistantReply(JSON.parse(body));
      res.statusCode = reply ? 200 : 502;
      res.end(JSON.stringify(reply ?? { error: "no_reply" }));
    } catch (error) {
      let code = "api_error";
      if (error instanceof Anthropic.AuthenticationError) code = "no_api_key";
      else if (error instanceof Anthropic.RateLimitError) code = "rate_limited";
      else if (error instanceof Anthropic.APIConnectionError) code = "no_connection";
      else if (error instanceof Anthropic.APIError) code = `api_error_${error.status}`;
      else if (error instanceof SyntaxError) code = "bad_request";
      else if (/credentials|apiKey|API key/i.test(String(error?.message))) code = "no_api_key";
      console.error("[assistant]", code, error?.message);
      res.statusCode = code === "no_api_key" ? 401 : 503;
      res.end(JSON.stringify({ error: code }));
    }
  };
}
