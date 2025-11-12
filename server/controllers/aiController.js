import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);


export const fetchInterviewData = async (req, res) => {
    try {
      const { company, position } = req.body;
      console.log("📥 Request body:", req.body);  // debug
  
      if (!company || !position) {
        console.log("❌ Missing company or position");
        return res.status(400).json({ error: "Company and position are required" });
      }
  
      const prompt = `
        Give detailed interview experience summaries for the company "${company}" 
        and the position "${position}".
        Include rounds, questions, difficulty, tips.
      `;
  
      const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
      const result = await model.generateContent(prompt);
  
      const reply = result.response.text();
      console.log("✅ Gemini reply:", reply.substring(0, 200));
  
      const newQuery = new Query({ company, position, reply });
      await newQuery.save();
      console.log("💾 Saved to DB:", newQuery._id);
  
      res.json({ success: true, reply });
  
    } catch (err) {
      console.error("❌ ERROR in AI Controller:", err); // print full error
      res.status(500).json({ success: false, message: err.message });
    }
  };
  