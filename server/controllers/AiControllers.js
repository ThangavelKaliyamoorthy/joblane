const dotenv = require("dotenv");
const Tesseract = require("tesseract.js");

dotenv.config();

console.log("HUGGINGFACE_API_KEY:", process.env.HUGGINGFACE_API_KEY ? "Loaded ✅" : "Missing ❌");


const model = "mistralai/Mistral-7B-Instruct-v0.1"; // ✅ Free & available model on Hugging Face

// ----------- TEXT-BASED ANALYSIS -----------
exports.analyzeResume = async (req, res) => {
  try {
    const { resumeText, jobDescription } = req.body;

    const prompt = `
You are an AI career mentor. Analyze the following resume and job description:
1. Identify missing skills required for this job.
2. Suggest a personalized step-by-step learning plan.
3. Recommend online learning resources (Coursera, Udemy, YouTube).
4. End with a motivational message.

Resume:
${resumeText}

Job Description:
${jobDescription}
`;

    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error("Hugging Face Text Error:", data.error);
      return res.status(500).json({ error: data.error });
    }

    res.status(200).json({
      response: data[0]?.generated_text || "AI response not available",
    });

  } catch (error) {
    console.error("AI Text Error:", error);
    res.status(500).json({ error: "AI analysis failed" });
  }
};


// ----------- IMAGE-BASED ANALYSIS -----------
exports.analyzeResumeImage = async (req, res) => {
  try {
    if (!req.files || !req.files.resumeImage) {
      return res.status(400).json({ error: "No resume image uploaded" });
    }

    const resumeImage = req.files.resumeImage;

    // Use Tesseract to extract text from image
    const ocrResult = await Tesseract.recognize(resumeImage.data, "eng");
    const extractedText = ocrResult.data.text;

    const prompt = `
You are an AI career mentor. Based on the extracted resume text below:
1. List the candidate's top 5 skills.
2. Suggest matching job roles.
3. Identify missing skills for AI/Software Engineering roles.
4. Give a step-by-step learning plan.
5. End with motivational advice.

Resume Text:
${extractedText}
`;

    const response = await fetch(`https://api-inference.huggingface.co/models/${model}`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        inputs: prompt,
      }),
    });

    const data = await response.json();

    if (data.error) {
      console.error("Hugging Face Image Error:", data.error);
      return res.status(500).json({ error: data.error });
    }

    res.status(200).json({
      extractedText,
      response: data[0]?.generated_text || "AI response not available",
    });

  } catch (error) {
    console.error("AI Image Error:", error);
    res.status(500).json({ error: "AI analysis failed" });
  }
};
