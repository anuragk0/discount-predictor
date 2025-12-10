import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

export async function getDiscountFromAI(prompt) {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are an inventory analyst. Return only a single integer between 0 and 50 as the discount percentage."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      max_tokens: 10,
      temperature: 0
    });

    const text = response.choices[0]?.message?.content?.trim() || "";
    const match = text.match(/\b\d{1,2}\b/);
    return match ? Number(match[0]) : 0;

  } catch (err) {
    console.error("AI Error:", err.message);
    throw new Error("OpenAI API request failed. Try reducing page_size parameter.");
  }
}
