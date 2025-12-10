// import { GoogleGenerativeAI } from "@google/generative-ai";

// const genAI = new GoogleGenerativeAI(process.env.GEMINI_KEY);
// const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

// export async function getDiscountFromAI(prompt) {
//   const result = await model.generateContent(prompt);
//   const text = result.response.text();

//   const match = text.match(/\b\d{1,2}\b/);
//   if (!match) return 0;

//   const num = Number(match[0]);
//   return Math.min(50, Math.max(0, num));
// }
