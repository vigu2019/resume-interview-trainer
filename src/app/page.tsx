"use client";

import { motion } from "framer-motion";
import { ArrowRight, Bot, FileText, Sparkles, Target, Zap } from "lucide-react";
import Link from "next/link";
import "./page.module.css"; // Since we use global styles too, we might not need this but just in case.

export default function Home() {
  return (
    <main className="landing-container">
      {/* Navigation */}
      <nav className="glass-panel" style={{ margin: "20px auto", maxWidth: "1200px", padding: "16px 32px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px", fontWeight: "700", fontSize: "1.2rem" }}>
          <Bot size={28} color="var(--accent-primary)" />
          <span>Interv<span className="text-gradient-accent">AI</span></span>
        </div>
        <div style={{ display: "flex", gap: "20px" }}>
          <Link href="/dashboard" className="btn-secondary" style={{ textDecoration: "none" }}>Log In</Link>
          <Link href="/dashboard" className="btn-primary" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "8px" }}>
            Get Started <ArrowRight size={18} />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section style={{ minHeight: "80vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 20px" }}>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: "800px" }}
        >
          <div style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "rgba(109, 40, 217, 0.15)", border: "1px solid rgba(109, 40, 217, 0.4)", borderRadius: "20px", padding: "6px 16px", marginBottom: "24px", fontSize: "0.9rem", color: "var(--accent-primary)", fontWeight: "600" }}>
            <Sparkles size={16} /> AI-Powered Career Assistant
          </div>
          
          <h1 style={{ fontSize: "clamp(3rem, 5vw, 5rem)", marginBottom: "24px", lineHeight: "1.1" }}>
            Land your dream job with <br />
            <span className="text-gradient-accent">AI Precision.</span>
          </h1>
          
          <p style={{ fontSize: "1.25rem", color: "var(--text-secondary)", marginBottom: "40px", maxWidth: "600px", marginInline: "auto" }}>
            Upload your resume, analyze it against any job description, and practice with our AI interviewer to perfect your pitch.
          </p>
          
          <div style={{ display: "flex", gap: "20px", justifyContent: "center", flexWrap: "wrap" }}>
            <Link href="/dashboard" className="btn-primary" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "10px", padding: "16px 32px", fontSize: "1.1rem" }}>
              Start for Free <Zap size={20} />
            </Link>
            <Link href="#features" className="btn-secondary" style={{ textDecoration: "none", padding: "16px 32px", fontSize: "1.1rem" }}>
              How it works
            </Link>
          </div>
        </motion.div>
      </section>

      {/* Features Showcase */}
      <section id="features" style={{ padding: "100px 20px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", fontSize: "2.5rem", marginBottom: "60px" }}>Your unfair advantage.</h2>
        
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
          
          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel" 
            style={{ padding: "40px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
          >
            <div style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--accent-secondary)", padding: "16px", borderRadius: "16px", marginBottom: "24px" }}>
              <FileText size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "16px" }}>Resume Tailoring</h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>
              Instantly identify missing keywords and formatting issues compared to the exact job you want.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel" 
            style={{ padding: "40px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
          >
            <div style={{ background: "rgba(109, 40, 217, 0.1)", color: "var(--accent-primary)", padding: "16px", borderRadius: "16px", marginBottom: "24px" }}>
              <Bot size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "16px" }}>AI Mock Interviews</h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>
              Practice answering hyper-specific questions generated from your resume and the target role.
            </p>
          </motion.div>

          <motion.div 
            whileHover={{ y: -10 }}
            className="glass-panel" 
            style={{ padding: "40px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}
          >
            <div style={{ background: "rgba(255, 152, 0, 0.1)", color: "#ff9800", padding: "16px", borderRadius: "16px", marginBottom: "24px" }}>
              <Target size={32} />
            </div>
            <h3 style={{ fontSize: "1.5rem", marginBottom: "16px" }}>Actionable Feedback</h3>
            <p style={{ color: "var(--text-secondary)", lineHeight: "1.6" }}>
              Receive a comprehensive post-interview report with scoring, strengths, and areas to improve.
            </p>
          </motion.div>

        </div>
      </section>
    </main>
  );
}
