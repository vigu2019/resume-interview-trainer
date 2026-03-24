"use client";

import { ArrowRight, FileText, MessageSquare, Plus } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function DashboardOverview() {
  return (
    <div style={{ padding: "0 24px" }}>
      <header style={{ marginBottom: "32px" }}>
        <h1 style={{ fontSize: "2rem", marginBottom: "8px" }}>Welcome back, User</h1>
        <p style={{ color: "var(--text-secondary)" }}>Here's an overview of your interview prep progress.</p>
      </header>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px", marginBottom: "40px" }}>
        
        {/* Quick Action Card 1 */}
        <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
            <div style={{ background: "rgba(109, 40, 217, 0.1)", color: "var(--accent-primary)", padding: "12px", borderRadius: "12px" }}>
              <FileText size={24} />
            </div>
          </div>
          <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>Analyze New Resume</h3>
          <p style={{ color: "var(--text-secondary)", marginBottom: "24px", flex: 1 }}>
            Upload a resume and job description to get AI-powered tailoring suggestions.
          </p>
          <Link href="/dashboard/resume" className="btn-primary" style={{ textDecoration: "none", textAlign: "center" }}>
            Start Analysis
          </Link>
        </motion.div>

        {/* Quick Action Card 2 */}
        <motion.div whileHover={{ y: -5 }} className="glass-panel" style={{ padding: "24px", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "16px" }}>
            <div style={{ background: "rgba(16, 185, 129, 0.1)", color: "var(--accent-secondary)", padding: "12px", borderRadius: "12px" }}>
              <MessageSquare size={24} />
            </div>
          </div>
          <h3 style={{ fontSize: "1.25rem", marginBottom: "8px" }}>Practice Interview</h3>
          <p style={{ color: "var(--text-secondary)", marginBottom: "24px", flex: 1 }}>
            Jump into a mock interview session tailored to your latest resume.
          </p>
          <Link href="/dashboard/interview" className="btn-secondary" style={{ textDecoration: "none", textAlign: "center" }}>
            Start Mock Interview
          </Link>
        </motion.div>

      </div>

      <section>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "24px" }}>Recent Activity</h2>
        <div className="glass-panel" style={{ padding: "24px", textAlign: "center", color: "var(--text-secondary)" }}>
          <p>No recent activity. Start analyzing a resume or practice an interview!</p>
        </div>
      </section>

    </div>
  );
}
