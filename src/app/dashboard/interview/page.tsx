"use client";

import { useState, useRef, useEffect } from "react";
import { Send, Bot, User, Mic, FileText, CheckCircle, Volume2, VolumeX } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type Message = {
  id: string;
  role: "system" | "user" | "assistant";
  content: string;
};

export default function MockInterviewPage() {
  const [persona, setPersona] = useState<"Technical" | "Behavioral">("Technical");
  const [voiceEnabled, setVoiceEnabled] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isGeneratingReport, setIsGeneratingReport] = useState(false);
  const [report, setReport] = useState<string | null>(null);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([
      {
        id: "1",
        role: "assistant",
        content: `Hello! I'm your AI interviewer. We'll be doing a ${persona} interview today. Tell me a bit about yourself and we'll get started!`,
      }
    ]);
  }, [persona]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const speak = (text: string) => {
    if (!voiceEnabled || !window.speechSynthesis) return;
    const cleanText = text.replace(/(\*\*|__)(.*?)\1/g, '$2').replace(/[*_~`#]/g, '');
    const utterance = new SpeechSynthesisUtterance(cleanText);
    window.speechSynthesis.speak(utterance);
  };

  const handleSend = async () => {
    if (!input.trim() || isLoading || report) return;
    
    // Stop any ongoing speech when user sends a new message
    if (window.speechSynthesis) window.speechSynthesis.cancel();
    
    const userMsgContent = input;
    setInput("");
    const newMessage: Message = { id: Date.now().toString(), role: "user", content: userMsgContent };
    
    setMessages(prev => [...prev, newMessage]);
    setIsLoading(true);

    try {
      const apiMessages = [...messages, newMessage].map(m => ({
        role: m.role,
        content: m.content
      }));
      
      let resumeContext = null;
      try {
        const stored = localStorage.getItem("resumeContext");
        if (stored) resumeContext = JSON.parse(stored);
      } catch (e) {}

      const res = await fetch("/api/interview/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: apiMessages, resumeContext, persona })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to get response");

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: data.reply
      }]);
      
      speak(data.reply);
      
    } catch (err: any) {
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: `[Error: ${err.message}]`
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleEndInterview = async () => {
    if (messages.length <= 2) {
      alert("Please answer at least one question before ending the interview.");
      return;
    }
    
    setIsGeneratingReport(true);
    try {
      let resumeContext = null;
      try {
        const stored = localStorage.getItem("resumeContext");
        if (stored) resumeContext = JSON.parse(stored);
      } catch (e) {}

      const res = await fetch("/api/interview/report", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages, resumeContext, persona })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate report");

      setReport(data.report);
    } catch (error) {
      console.error(error);
      alert("Failed to generate report.");
    } finally {
      setIsGeneratingReport(false);
    }
  };

  const formatMarkdown = (text: string) => {
    return text.split('\n').map((line, i) => {
      if (line.startsWith('- **')) {
        return <p key={i} style={{ marginBottom: "8px" }}><strong style={{ color: "var(--accent-primary)" }}>{line.replace('- **', '').replace('**:', ':')}</strong></p>;
      }
      if (line.startsWith('**')) {
        return <h3 key={i} style={{ color: "white", marginTop: "16px", marginBottom: "8px" }}>{line.replace(/\*\*/g, '')}</h3>;
      }
      return <p key={i} style={{ marginBottom: "8px" }}>{line}</p>;
    });
  };

  return (
    <div style={{ height: "calc(100vh - 120px)", display: "flex", flexDirection: "column", maxWidth: "800px", margin: "0 auto" }}>
      
      <header style={{ marginBottom: "24px", flexShrink: 0, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
        <div>
          <h1 style={{ fontSize: "2rem", marginBottom: "8px", display: "flex", alignItems: "center", gap: "12px" }}>
            Mock Interview 
            {!report && <span style={{ fontSize: "0.8rem", padding: "4px 10px", background: "rgba(109, 40, 217, 0.2)", borderRadius: "12px", color: "var(--accent-primary)" }}>Active Session</span>}
            {report && <span style={{ fontSize: "0.8rem", padding: "4px 10px", background: "rgba(16, 185, 129, 0.2)", borderRadius: "12px", color: "#10b981" }}>Completed</span>}
          </h1>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <p style={{ color: "var(--text-secondary)" }}>Persona: </p>
            <select 
              value={persona} 
              onChange={(e) => setPersona(e.target.value as any)}
              disabled={messages.length > 1 || !!report}
              style={{ background: "rgba(0,0,0,0.3)", border: "1px solid var(--glass-border)", color: "white", padding: "4px 8px", borderRadius: "6px", outline: "none", cursor: (messages.length > 1) ? "not-allowed" : "pointer" }}
            >
              <option value="Technical">Technical (Coding / Design)</option>
              <option value="Behavioral">Behavioral (STAR Method / HR)</option>
            </select>
            
            <button 
              onClick={() => {
                if (voiceEnabled && window.speechSynthesis) window.speechSynthesis.cancel();
                setVoiceEnabled(!voiceEnabled);
              }} 
              style={{ display: "flex", gap: "6px", alignItems: "center", background: voiceEnabled ? "rgba(16, 185, 129, 0.2)" : "rgba(255, 255, 255, 0.1)", border: voiceEnabled ? "1px solid rgba(16, 185, 129, 0.4)" : "1px solid rgba(255,255,255,0.2)", padding: "4px 10px", borderRadius: "6px", color: voiceEnabled ? "#10b981" : "white", cursor: "pointer", transition: "all 0.2s" }}
            >
              {voiceEnabled ? <Volume2 size={16} /> : <VolumeX size={16} />} 
              <span style={{ fontSize: "0.8rem" }}>TTS Voice</span>
            </button>
          </div>
        </div>
        
        {!report && (
          <button onClick={handleEndInterview} disabled={isGeneratingReport} className="btn-secondary" style={{ display: "flex", gap: "8px", alignItems: "center", border: "1px solid rgba(239, 68, 68, 0.3)", color: "#ef4444", background: "rgba(239, 68, 68, 0.1)", padding: "10px 16px", borderRadius: "8px", cursor: isGeneratingReport ? "progress" : "pointer" }}>
             {isGeneratingReport ? "Generating Report..." : ( <><CheckCircle size={18} /> End & Get Report</> )}
          </button>
        )}
      </header>

      {/* Main Area */}
      {report ? (
        <AnimatePresence>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="glass-panel" style={{ flex: 1, padding: "32px", overflowY: "auto", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
              <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "rgba(16, 185, 129, 0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText color="#10b981" size={24} />
              </div>
              <h2 style={{ fontSize: "1.5rem" }}>Final Interview Report</h2>
            </div>
            
            <div style={{ color: "var(--text-secondary)", lineHeight: "1.6", background: "rgba(0,0,0,0.2)", padding: "24px", borderRadius: "12px", border: "1px solid var(--glass-border)" }}>
              {formatMarkdown(report)}
            </div>
            
            <button onClick={() => { setReport(null); setMessages([ { id: "1", role: "assistant", content: `Hello! I'm your AI interviewer. We'll be doing a ${persona} interview today. Tell me a bit about yourself and we'll get started!` } ]); }} className="btn-primary" style={{ marginTop: "32px", width: "100%", justifyContent: "center" }}>
              Start New Interview
            </button>
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="glass-panel" style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          
          <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "24px" }}>
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ 
                    display: "flex", 
                    gap: "16px",
                    alignSelf: msg.role === "user" ? "flex-end" : "flex-start",
                    flexDirection: msg.role === "user" ? "row-reverse" : "row",
                    maxWidth: "80%"
                  }}
                >
                  <div style={{ 
                    width: "40px", 
                    height: "40px", 
                    borderRadius: "50%", 
                    background: msg.role === "user" ? "linear-gradient(135deg, var(--accent-secondary), #047857)" : "linear-gradient(135deg, var(--accent-primary), #4c1d95)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                    boxShadow: "0 4px 14px rgba(0,0,0,0.2)"
                  }}>
                    {msg.role === "user" ? <User size={20} color="white" /> : <Bot size={20} color="white" />}
                  </div>

                  <div style={{ 
                    background: msg.role === "user" ? "rgba(255, 255, 255, 0.1)" : "rgba(109, 40, 217, 0.15)",
                    border: msg.role === "user" ? "1px solid rgba(255, 255, 255, 0.1)" : "1px solid rgba(109, 40, 217, 0.3)",
                    padding: "16px",
                    borderRadius: "16px",
                    borderTopRightRadius: msg.role === "user" ? "4px" : "16px",
                    borderTopLeftRadius: msg.role === "assistant" ? "4px" : "16px",
                    lineHeight: "1.6",
                    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
                    whiteSpace: "pre-wrap"
                  }}>
                    {msg.content.split(/(\*\*.*?\*\*)/g).map((part, i) => {
                      if (part.startsWith('**') && part.endsWith('**')) {
                        return <strong key={i} style={{ color: "var(--accent-primary)", fontSize: "1.05em", marginTop: "8px", display: "inline-block" }}>{part.slice(2, -2)}</strong>;
                      }
                      return <span key={i}>{part}</span>;
                    })}
                  </div>
                </motion.div>
              ))}
              {isLoading && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ alignSelf: "flex-start", display: "flex", gap: "16px", maxWidth: "80%" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "linear-gradient(135deg, var(--accent-primary), #4c1d95)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Bot size={20} color="white" />
                  </div>
                  <div style={{ background: "rgba(109, 40, 217, 0.15)", border: "1px solid rgba(109, 40, 217, 0.3)", padding: "16px 20px", borderRadius: "16px", borderTopLeftRadius: "4px", display: "flex", alignItems: "center" }}>
                    <div style={{ display: "flex", gap: "6px", alignItems: "center", height: "24px" }}>
                      {[0, 1, 2].map((i) => (
                        <motion.div
                          key={i}
                          animate={{ y: [0, -6, 0] }}
                          transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.2 }}
                          style={{ width: "8px", height: "8px", background: "var(--accent-primary)", borderRadius: "50%" }}
                        />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
            <div ref={messagesEndRef} />
          </div>

          <div style={{ padding: "20px", borderTop: "1px solid var(--glass-border)", background: "rgba(0,0,0,0.2)", display: "flex", gap: "12px", alignItems: "flex-end" }}>
            <textarea 
              className="input-field" 
              placeholder="Type your answer... (Press Enter to send)"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSend();
                }
              }}
              style={{ flex: 1, minHeight: "50px", maxHeight: "150px", resize: "none", borderRadius: "24px", padding: "14px 20px" }}
            />
            
            <button 
              className="btn-primary" 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              style={{ borderRadius: "50%", width: "50px", height: "50px", padding: 0, display: "flex", alignItems: "center", justifyContent: "center", opacity: (input.trim() && !isLoading) ? 1 : 0.5 }}
            >
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
