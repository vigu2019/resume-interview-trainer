import { Bot, Home, FileText, MessageSquare, Menu, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import "./dashboard.css"; // We'll create a specific CSS or just use globals.

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="dashboard-container">
      {/* Sidebar sidebar */}
      <aside className="dashboard-sidebar glass-panel">
        <div className="sidebar-header">
          <Bot size={28} color="var(--accent-primary)" />
          <span className="sidebar-title">Interv<span className="text-gradient-accent">AI</span></span>
        </div>
        
        <nav className="sidebar-nav">
          <Link href="/dashboard" className="nav-item active">
            <Home size={20} />
            <span>Overview</span>
          </Link>
          <Link href="/dashboard/resume" className="nav-item">
            <FileText size={20} />
            <span>Resume Match</span>
          </Link>
          <Link href="/dashboard/interview" className="nav-item">
            <MessageSquare size={20} />
            <span>Mock Interview</span>
          </Link>
          <Link href="/dashboard/settings" className="nav-item">
            <Settings size={20} />
            <span>Settings</span>
          </Link>
        </nav>
        
        <div className="sidebar-footer">
          <Link href="/" className="nav-item logout">
            <LogOut size={20} />
            <span>Exit</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="dashboard-main">
        <header className="dashboard-header glass-panel">
          <div className="mobile-menu">
            <Menu size={24} />
          </div>
          <div className="header-actions">
            <div className="user-profile">
               <span className="user-avatar">U</span>
            </div>
          </div>
        </header>

        <div className="dashboard-content">
          {children}
        </div>
      </main>
    </div>
  );
}
