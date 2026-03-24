import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || "dummy",
  baseURL: "https://api.groq.com/openai/v1"
});

export async function POST(req: Request) {
  try {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === "dummy") {
      return NextResponse.json(
        { error: "Groq API key missing. Please add it to .env.local" },
        { status: 400 }
      );
    }

    const { resumeText, jobDescription } = await req.json();

    if (!resumeText || !jobDescription) {
      return NextResponse.json({ error: "Missing resumeText or jobDescription." }, { status: 400 });
    }

    const completion = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are an expert technical recruiter and resume reviewer. Given a resume and a job description, provide ONLY a valid JSON response containing exactly these three keys: 1) matchPercentage (number between 0-100), 2) missingKeywords (array of strings), 3) improvementSuggestions (array of strings). Do not include any other text or formatting."
        },
        {
          role: "user",
          content: `Resume:\n${resumeText}\n\nJob Description:\n${jobDescription}`
        }
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(completion.choices[0].message.content || "{}");
    
    return NextResponse.json(result);
  } catch (error: any) {
    console.error("Resume analysis error:", error);
    return NextResponse.json({ error: error.message || "Failed to analyze resume." }, { status: 500 });
  }
}
