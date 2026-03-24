# 🚀 AI Resume & Interview Assistant

A powerful, Next.js-based web application designed to help candidates perfectly tailor their resumes to any job description and practice using an interactive, AI-driven Mock Interview room.

## ✨ Features

- **📄 Smart PDF Parsing:** Instantly extracts text from uploaded resumes.
- **🎯 Resume Tailoring:** Leverages Llama 3 (via Groq) to compare your resume against a target job description, generating a match percentage, missing keywords, and actionable improvement suggestions.
- **🧠 AI Mock Interviews:** An interactive chat room where an AI acts as a tough-but-fair recruiter to test you.
- **🎭 Interview Personas:** Choose between **Technical** (Coding/System Design) or **Behavioral** (STAR Method/HR) interviews.
- **🗣️ Voice Mode (TTS):** Enable the Text-to-Speech toggle to have the AI literally talk to you, simulating a real Zoom interview.
- **📊 Final Performance Reports:** End the interview at any time to receive a comprehensive, graded markdown report of your performance.
- **💡 Ideal Answers:** Every time you answer a question, the AI evaluates you and gives you an "Ideal Answer" customized to your exact resume experience.

## 🛠️ Tech Stack

- **Frontend:** Next.js (App Router), React, Formidable UI / Framer Motion, Vanilla CSS (Premium Glassmorphism Design)
- **Backend:** Next.js API Route Handlers
- **AI Integrations:** Groq API (Llama 3), standardized via the OpenAI SDK wrapper
- **Utilities:** `pdf2json` for robust Node.js PDF extraction, Browser SpeechSynthesis API

## 🚀 Getting Started

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env.local` file and add your extremely fast, free Groq API key:
   ```env
   GROQ_API_KEY="gsk_your_key_here"
   ```
4. Run the development server:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000` securely in your browser!

## 💡 Architecture & Context Bridging
- The application stores your successfully parsed resume and target job context seamlessly in `localStorage`.
- When you transition into a Mock Interview, this context is securely hydrated into the backend AI system prompt, guaranteeing the interviewer asks you questions specific to *your* actual resume and target role!
