"use client";

import { useState } from "react";
import { UploadCloud, FileText, CheckCircle, AlertCircle, Percent, Search, Lightbulb } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ResumeMatchPage() {
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setResumeFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription) return;
    setIsAnalyzing(true);
    setError(null);
    setResult(null);

    try {
      // 1. Extract PDF Text
      const formData = new FormData();
      formData.append("file", resumeFile);

      const extractRes = await fetch("/api/extract-pdf", {
        method: "POST",
        body: formData,
      });

      if (!extractRes.ok) throw new Error("Failed to extract text from PDF. " + (await extractRes.text()));
      const extractData = await extractRes.json();
      
      // 2. Analyze Resume
      const analyzeRes = await fetch("/api/analyze-resume", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText: extractData.text, jobDescription }),
      });

      const resData = await analyzeRes.json();
      if (!analyzeRes.ok) throw new Error(resData.error || "Failed to analyze resume.");
      
      setResult(resData);
      
      // Save context for the Mock Interview feature
      localStorage.setItem("resumeContext", JSON.stringify({ 
        resumeText: extractData.text, 
        jobDescription 
      }));
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div style={{ padding: "0 24px", maxWidth: "1000px", margin: "0 auto", paddingBottom: "60px" }}>
      <header style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>Resume Tailoring</h1>
        <p style={{ color: "var(--text-secondary)" }}>Match your resume against a job description.</p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "24px", marginBottom: "40px" }}>
        
        {/* Left Column: Upload */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="glass-panel" style={{ padding: "24px" }}>
            <h3 style={{ fontSize: "1.25rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
              <FileText size={20} color="var(--accent-primary)" /> 1. Upload Resume
            </h3>
            
            <div 
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleFileDrop}
              style={{ 
                border: "2px dashed var(--glass-border)", 
                borderRadius: "12px", 
                padding: "40px 20px", 
                textAlign: "center",
                transition: "all 0.3s ease",
                cursor: "pointer",
                background: resumeFile ? "rgba(16, 185, 129, 0.05)" : "rgba(0,0,0,0.2)"
              }}
              onClick={() => document.getElementById("resume-upload")?.click()}
            >
              <input type="file" id="resume-upload" hidden accept=".pdf,.doc,.docx" onChange={handleFileChange} />
              {resumeFile ? (
                <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }}>
                  <CheckCircle size={40} color="var(--accent-secondary)" style={{ margin: "0 auto 16px" }} />
                  <p style={{ fontWeight: "600", color: "white" }}>{resumeFile.name}</p>
                </motion.div>
              ) : (
                <>
                  <UploadCloud size={40} color="var(--text-secondary)" style={{ margin: "0 auto 16px" }} />
                  <p style={{ fontWeight: "500", marginBottom: "8px" }}>Drag & Drop PDF or DOCX</p>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Job Description */}
        <div className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
          <h3 style={{ fontSize: "1.25rem", marginBottom: "16px", display: "flex", alignItems: "center", gap: "8px" }}>
            <AlertCircle size={20} color="var(--accent-secondary)" /> 2. Job Description
          </h3>
          
          <textarea 
            className="input-field" 
            placeholder="Paste job description here..."
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            style={{ flex: 1, minHeight: "150px", resize: "none", marginBottom: "24px" }}
          />
          
          <button 
            className="btn-primary" 
            disabled={!resumeFile || !jobDescription || isAnalyzing}
            onClick={handleAnalyze}
            style={{ width: "100%", opacity: (!resumeFile || !jobDescription) ? 0.5 : 1 }}
          >
            {isAnalyzing ? "Analyzing..." : "Analyze Match"}
          </button>

          {error && (
            <div style={{ padding: "12px", background: "rgba(239, 68, 68, 0.1)", color: "#ef4444", borderRadius: "8px", marginTop: "16px", fontSize: "0.9rem" }}>
              {error}
            </div>
          )}
        </div>
      </div>

      {/* Results Section */}
      <AnimatePresence>
        {isAnalyzing && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="glass-panel" style={{ padding: "40px", display: "flex", flexDirection: "column", alignItems: "center", gap: "24px", border: "1px solid rgba(109, 40, 217, 0.4)" }}>
            <motion.div 
               animate={{ rotate: 360 }} 
               transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
               style={{ width: "60px", height: "60px", border: "4px solid rgba(109, 40, 217, 0.2)", borderTopColor: "var(--accent-primary)", borderRadius: "50%" }}
            />
            <h3 style={{ fontSize: "1.25rem", color: "white" }}>Scanning Resume and Target Role...</h3>
            <p style={{ color: "var(--text-secondary)" }}>Our AI is extracting keywords and generating feedback.</p>
          </motion.div>
        )}
        {(result && !isAnalyzing) && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="glass-panel" style={{ padding: "32px", border: "1px solid rgba(16, 185, 129, 0.4)" }}>
            <h2 style={{ fontSize: "1.75rem", marginBottom: "24px", display: "flex", alignItems: "center", gap: "12px" }}>
              <SparklesIcon /> Analysis Complete
            </h2>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "32px" }}>
              {/* Score */}
              <div style={{ textAlign: "center", padding: "32px", background: "rgba(0,0,0,0.3)", borderRadius: "16px" }}>
                <div style={{ fontSize: "4rem", fontWeight: "700", color: "var(--accent-secondary)", lineHeight: "1" }}>
                  {result.matchPercentage}%
                </div>
                <p style={{ color: "var(--text-secondary)", marginTop: "12px", fontSize: "1.1rem" }}>Match Score</p>
              </div>

              {/* Details */}
              <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <div>
                  <h4 style={{ fontSize: "1.2rem", color: "#f59e0b", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                    <Search size={20} /> Missing Keywords
                  </h4>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {result.missingKeywords?.length ? result.missingKeywords.map((kw: string, i: number) => (
                      <span key={i} style={{ padding: "6px 12px", background: "rgba(245, 158, 11, 0.1)", color: "#fcd34d", borderRadius: "20px", fontSize: "0.9rem" }}>{kw}</span>
                    )) : <span style={{ color: "var(--text-secondary)" }}>Great! You hit all primary keywords.</span>}
                  </div>
                </div>

                <div>
                  <h4 style={{ fontSize: "1.2rem", color: "var(--accent-primary)", display: "flex", alignItems: "center", gap: "8px", marginBottom: "12px" }}>
                    <Lightbulb size={20} /> Improvement Suggestions
                  </h4>
                  <ul style={{ listStylePosition: "inside", color: "var(--text-primary)", display: "flex", flexDirection: "column", gap: "8px" }}>
                    {result.improvementSuggestions?.map((sug: string, i: number) => (
                      <li key={i} style={{ background: "rgba(255,255,255,0.05)", padding: "12px 16px", borderRadius: "8px" }}>{sug}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

function SparklesIcon() {
  return <Percent size={28} color="var(--accent-secondary)" />;
}
