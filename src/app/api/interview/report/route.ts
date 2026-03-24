import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.GROQ_API_KEY || "dummy",
  baseURL: "https://api.groq.com/openai/v1"
});

export async function POST(req: Request) {
  try {
    if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY === "dummy") {
      return NextResponse.json({ error: "Groq API key missing." }, { status: 400 });
    }

    const { messages, resumeContext, persona } = await req.json();

    const systemPrompt = `You are an expert technical recruiter. You have just finished a ${persona || "Technical"} mock interview with a candidate.
Below is the transcript of the interview. Please generate a detailed final evaluation report.
Format your output as a pure markdown document without any conversational filler. Include the following sections:
- **Overall Score:** (e.g. 85/100)
- **Key Strengths:** (Bullet points)
- **Areas for Improvement:** (Bullet points)
- **Final Verdict:** (A paragraph summarizing their performance)
${resumeContext ? `\nCandidate Resume Summary:\n${resumeContext.resumeText}\nTarget Job:\n${resumeContext.jobDescription}` : ""}
`;

    const completion = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Here is the interview transcript:\n${JSON.stringify(messages)}` }
      ],
    });

    return NextResponse.json({ report: completion.choices[0].message.content });
  } catch (err: any) {
    console.error("Report generation error:", err);
    return NextResponse.json({ error: err.message || "Failed to generate report" }, { status: 500 });
  }
}
