import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const runTest = async () => {
  try {
    // 👇 use the correct current model name
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });


    const result = await model.generateContent("Hello Gemini, say hi to Ritik!");
    console.log("✅ Gemini says:", result.response.text());
  } catch (err) {
    console.error("❌ Gemini error:", err.message);
  }
};

runTest();
