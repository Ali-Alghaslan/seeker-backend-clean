import express from "express";
import cors from "cors";
import client from "./index.mjs";

const app = express();
app.use(cors());
app.use(express.json());

// 🔥 مسار الذكاء الاصطناعي
app.post("/analyze", async (req, res) => {
  try {
    const code = req.body.code;

    const response = await client.responses.create({
      model: "gpt-4o-mini",
      input: `حلل الكود التالي واذكر الأخطاء فيه وسبب الخطأ:\n\n${code}`
    });

    const aiText = response.output[0].content[0].text;
    res.json({ result: aiText });

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "حدث خطأ من جهة الذكاء الاصطناعي." });
  }
});

// 🔥 تفعيل السيرفر
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});