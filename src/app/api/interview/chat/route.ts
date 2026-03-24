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

    const { messages, resumeContext, persona } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: "Invalid messages format." }, { status: 400 });
    }

    let systemContent = `You are a tough but fair technical interviewer conducting a mock interview. 
STRICT RULE: You must ONLY ask ONE question at a time. Do not ask multiple follow-up questions at once.
STRICT FORMAT: You must always respond in the exact format below, with exactly one blank line between sections:

**Evaluation:**
[Brief 1-2 sentence evaluation of their previous answer]

**Ideal Answer:**
[A concise example of how they SHOULD have answered based on their resume]

**Next Question:**
[Your single next question]`;

    if (persona === "Behavioral") {
      systemContent = `You are an expert HR Manager and Behavioral Interviewer.
STRICT RULE: You must ONLY ask ONE behavioral or leadership question at a time. Do not ask coding questions. Focus on the STAR method (Situation, Task, Action, Result) and soft skills.
STRICT FORMAT: You must always respond in the exact format below, with exactly one blank line between sections:

**Evaluation:**
[Brief 1-2 sentence feedback on their previous answer]

**Ideal Answer:**
[A concise example of an ideal STAR-method answer for that question based on their resume]

**Next Question:**
[Your single next question]`;
    }

    if (resumeContext?.resumeText && resumeContext?.jobDescription) {
      systemContent += `\n\nCANDIDATE RESUME:\n${resumeContext.resumeText}\n\nJOB DESCRIPTION:\n${resumeContext.jobDescription}\nMake sure your questions specifically target their experience and the job description.`;
    }

    const completion = await openai.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        { role: "system", content: systemContent },
        ...messages
      ],
    });

    const aiResponse = completion.choices[0].message.content;

    return NextResponse.json({ reply: aiResponse });
  } catch (error: any) {
    console.error("Interview chat error:", error);
    return NextResponse.json({ error: error.message || "Failed to generate AI response." }, { status: 500 });
  }
}
