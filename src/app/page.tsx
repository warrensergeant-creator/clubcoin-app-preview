"use client";
import { useState } from "react";

/* ── SVG Icon Components ── */
const Icons = {
  home: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  ),
  ticket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 9a3 3 0 013-3h14a3 3 0 013 3v0a3 3 0 01-3 3v0a3 3 0 013 3v0a3 3 0 01-3 3H5a3 3 0 01-3-3v0a3 3 0 013-3v0a3 3 0 01-3-3z" />
      <path d="M13 6v4m0 4v4" />
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  banknote: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="6" width="20" height="12" rx="2" />
      <circle cx="12" cy="12" r="2" />
      <path d="M6 12h.01M18 12h.01" />
    </svg>
  ),
  user: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  bell: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
    </svg>
  ),
  trophy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 9H4.5a2.5 2.5 0 010-5H6m12 5h1.5a2.5 2.5 0 000-5H18" />
      <path d="M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20 7 22m10 0c0-2-0.85-3.25-2.03-3.79A1.07 1.07 0 0114 17v-2.34" />
      <path d="M18 2H6v7a6 6 0 1012 0V2z" />
    </svg>
  ),
  chevron: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" style={{width:16,height:16}}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  ),
  star: (
    <svg viewBox="0 0 24 24" fill="currentColor" style={{width:14,height:14}}>
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  ),
  settings: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
    </svg>
  ),
};

/* ── Tab Bar Component ── */
function TabBar({ active, onSelect }: { active: string; onSelect: (t: string) => void }) {
  const tabs = [
    { id: "home", label: "Home", icon: Icons.home },
    { id: "draws", label: "Draws", icon: Icons.ticket },
    { id: "enter", label: "", icon: Icons.plus },
    { id: "savings", label: "Savings", icon: Icons.banknote },
    { id: "profile", label: "Profile", icon: Icons.user },
  ];
  return (
    <div className="tab-bar">
      {tabs.map((t) =>
        t.id === "enter" ? (
          <button key={t.id} className="enter-btn" onClick={() => onSelect(t.id)}>
            {t.icon}
          </button>
        ) : (
          <button key={t.id} className={`tab-item ${active === t.id ? "active" : ""}`} onClick={() => onSelect(t.id)}>
            {t.icon}
            <span>{t.label}</span>
          </button>
        )
      )}
    </div>
  );
}


/* ── Home Screen ── */
function HomeScreen() {
  return (
    <div className="screen-content" style={{ padding: "0 16px" }}>
      {/* Status bar spacer */}
      <div style={{ height: 54 }} />

      {/* Nav Bar */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "linear-gradient(135deg, #FF641A, #FF8A50)",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: 700, fontSize: 14
          }}>CC</div>
          <span style={{ fontWeight: 700, fontSize: 18, letterSpacing: 1 }}>CLUBCOIN</span>
        </div>
        <div style={{ color: "var(--cc-text-secondary)", cursor: "pointer" }}>{Icons.bell}</div>
      </div>

      {/* Hero Draw Card */}
      <div className="card card-accent" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, color: "var(--cc-orange)", textTransform: "uppercase", letterSpacing: 1 }}>Weekly Draw</p>
            <p style={{ fontSize: 28, fontWeight: 700, marginTop: 4 }}>$25,000</p>
            <p style={{ fontSize: 12, color: "var(--cc-text-secondary)", marginTop: 2 }}>Prize Pool</p>
          </div>
          <div style={{
            background: "linear-gradient(135deg, #FF641A, #FF8A50)",
            borderRadius: 12, padding: "8px 14px",
            color: "white", fontSize: 11, fontWeight: 600
          }}>
            2d 14h left
          </div>
        </div>
        <div style={{ marginTop: 16, background: "var(--cc-bg)", borderRadius: 10, padding: "10px 14px", display: "flex", justifyContent: "space-between" }}>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 16, fontWeight: 700 }}>3</p>
            <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>Your Entries</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 16, fontWeight: 700 }}>12,847</p>
            <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>Total Entries</p>
          </div>
          <div style={{ textAlign: "center" }}>
            <p style={{ fontSize: 16, fontWeight: 700, color: "var(--cc-green)" }}>1:4,282</p>
            <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>Your Odds</p>
          </div>
        </div>
      </div>

      {/* Stats Row */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
        <div className="card" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 10, color: "var(--cc-text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>Savings Balance</p>
          <p style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>$247.50</p>
          <p style={{ fontSize: 11, color: "var(--cc-green)", fontWeight: 600, marginTop: 2 }}>+12.4%</p>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <p style={{ fontSize: 10, color: "var(--cc-text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>SweepCoins</p>
          <p style={{ fontSize: 20, fontWeight: 700, marginTop: 4 }}>1,250</p>
          <p style={{ fontSize: 11, color: "var(--cc-text-secondary)", marginTop: 2 }}>≈ 50 entries</p>
        </div>
      </div>

      {/* Quick Actions */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Quick Actions</p>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Add Funds", emoji: "💰" },
          { label: "Enter Draw", emoji: "🎟️" },
          { label: "Invite", emoji: "👥" },
        ].map((a) => (
          <div key={a.label} className="card" style={{ textAlign: "center", cursor: "pointer", padding: "14px 8px" }}>
            <div style={{ fontSize: 24, marginBottom: 6 }}>{a.emoji}</div>
            <p style={{ fontSize: 11, fontWeight: 500 }}>{a.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Winners */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Recent Winners</p>
      <div className="card" style={{ marginBottom: 20 }}>
        {[
          { name: "Sarah M.", prize: "$5,000", tier: "Gold", color: "#F59E0B" },
          { name: "James T.", prize: "$1,000", tier: "Silver", color: "#9CA3AF" },
          { name: "Lisa K.", prize: "$500", tier: "Bronze", color: "#CD7F32" },
        ].map((w, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 2 ? "1px solid var(--cc-border)" : "none" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{
                width: 36, height: 36, borderRadius: "50%",
                background: `linear-gradient(135deg, ${w.color}, ${w.color}88)`,
                display: "flex", alignItems: "center", justifyContent: "center",
                color: "white", fontSize: 12, fontWeight: 600
              }}>{w.name[0]}</div>
              <div>
                <p style={{ fontSize: 13, fontWeight: 600 }}>{w.name}</p>
                <p style={{ fontSize: 11, color: "var(--cc-text-muted)" }}>{w.tier} Member</p>
              </div>
            </div>
            <p style={{ fontSize: 14, fontWeight: 700, color: "var(--cc-green)" }}>{w.prize}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


/* ── Draws Screen ── */
function DrawsScreen() {
  return (
    <div className="screen-content" style={{ padding: "0 16px" }}>
      <div style={{ height: 54 }} />
      <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Draws</p>
      <p style={{ fontSize: 13, color: "var(--cc-text-secondary)", marginBottom: 20 }}>Enter sweepstakes for a chance to win</p>

      {/* Active Draw */}
      <div className="card card-accent" style={{ marginBottom: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ fontSize: 11, fontWeight: 600, color: "var(--cc-orange)", textTransform: "uppercase", letterSpacing: 1 }}>🔴 Live Now</span>
          <span style={{ fontSize: 11, color: "var(--cc-text-muted)" }}>Ends Feb 28</span>
        </div>
        <p style={{ fontSize: 20, fontWeight: 700 }}>Weekly Grand Draw</p>
        <p style={{ fontSize: 28, fontWeight: 700, color: "var(--cc-orange)", margin: "8px 0" }}>$25,000</p>
        <div style={{ background: "var(--cc-bg)", borderRadius: 8, height: 6, marginBottom: 8 }}>
          <div style={{ background: "var(--cc-orange)", borderRadius: 8, height: 6, width: "72%" }} />
        </div>
        <p style={{ fontSize: 11, color: "var(--cc-text-muted)", marginBottom: 12 }}>12,847 / 18,000 entries</p>
        <button style={{
          width: "100%", padding: "12px", borderRadius: 12,
          background: "linear-gradient(135deg, var(--cc-orange), var(--cc-orange-light))",
          color: "white", fontWeight: 600, fontSize: 14, border: "none", cursor: "pointer"
        }}>Enter Draw — 25 SweepCoins</button>
      </div>

      {/* Upcoming Draws */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Upcoming</p>
      {[
        { name: "Monthly Mega Draw", prize: "$100,000", date: "Mar 15", cost: "100 SC" },
        { name: "Flash Friday", prize: "$2,500", date: "Feb 28", cost: "10 SC" },
      ].map((d, i) => (
        <div key={i} className="card" style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600 }}>{d.name}</p>
            <p style={{ fontSize: 11, color: "var(--cc-text-muted)" }}>{d.date} · {d.cost}</p>
          </div>
          <div>
            <p style={{ fontSize: 16, fontWeight: 700, textAlign: "right" }}>{d.prize}</p>
            <p style={{ fontSize: 10, color: "var(--cc-text-muted)", textAlign: "right" }}>Prize Pool</p>
          </div>
        </div>
      ))}

      {/* Past Results */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10, marginTop: 8 }}>Past Results</p>
      {[
        { name: "Weekly Draw #47", winner: "Sarah M.", prize: "$5,000", result: "Not Won" },
        { name: "Flash Friday #12", winner: "You!", prize: "$50", result: "Won!" },
      ].map((r, i) => (
        <div key={i} className="card" style={{ marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <p style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</p>
            <p style={{ fontSize: 11, color: "var(--cc-text-muted)" }}>Winner: {r.winner}</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ fontSize: 13, fontWeight: 700, color: r.result === "Won!" ? "var(--cc-green)" : "var(--cc-text-muted)" }}>{r.result}</p>
            <p style={{ fontSize: 11, color: "var(--cc-text-secondary)" }}>{r.prize}</p>
          </div>
        </div>
      ))}
    </div>
  );
}


/* ── Savings Screen ── */
function SavingsScreen() {
  return (
    <div className="screen-content" style={{ padding: "0 16px" }}>
      <div style={{ height: 54 }} />
      <p style={{ fontSize: 22, fontWeight: 700, marginBottom: 4 }}>Savings</p>
      <p style={{ fontSize: 13, color: "var(--cc-text-secondary)", marginBottom: 20 }}>Your crypto-backed savings</p>

      {/* Portfolio Value */}
      <div className="card card-accent" style={{ marginBottom: 16, textAlign: "center" }}>
        <p style={{ fontSize: 11, color: "var(--cc-text-muted)", textTransform: "uppercase", letterSpacing: 1 }}>Total Value</p>
        <p style={{ fontSize: 32, fontWeight: 700, margin: "8px 0" }}>$247.50</p>
        <p style={{ fontSize: 13, color: "var(--cc-green)", fontWeight: 600 }}>↑ $27.34 (12.4%)</p>
        <p style={{ fontSize: 11, color: "var(--cc-text-muted)", marginTop: 4 }}>Since you joined · 45 days ago</p>
      </div>

      {/* Allocation */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Treasury Allocation</p>
      <div className="card" style={{ marginBottom: 16 }}>
        {[
          { name: "Bitcoin (BTC)", pct: "80%", value: "$198.00", color: "#F7931A", bar: "80%" },
          { name: "Ethereum (ETH)", pct: "8%", value: "$19.80", color: "#627EEA", bar: "8%" },
          { name: "Cardano (ADA)", pct: "4%", value: "$9.90", color: "#0033AD", bar: "4%" },
          { name: "Solana (SOL)", pct: "3%", value: "$7.43", color: "#9945FF", bar: "3%" },
          { name: "Stablecoins", pct: "5%", value: "$12.37", color: "#26A17B", bar: "5%" },
        ].map((a, i) => (
          <div key={i} style={{ marginBottom: i < 4 ? 14 : 0 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: "50%", background: a.color }} />
                <span style={{ fontSize: 12, fontWeight: 500 }}>{a.name}</span>
              </div>
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 12, fontWeight: 600 }}>{a.value}</span>
                <span style={{ fontSize: 11, color: "var(--cc-text-muted)", width: 32, textAlign: "right" }}>{a.pct}</span>
              </div>
            </div>
            <div style={{ background: "var(--cc-bg)", borderRadius: 4, height: 4 }}>
              <div style={{ background: a.color, borderRadius: 4, height: 4, width: a.bar }} />
            </div>
          </div>
        ))}
      </div>

      {/* Info Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ color: "var(--cc-blue)", marginBottom: 6 }}>{Icons.shield}</div>
          <p style={{ fontSize: 11, fontWeight: 600 }}>Insured</p>
          <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>Assets protected</p>
        </div>
        <div className="card" style={{ textAlign: "center" }}>
          <div style={{ color: "var(--cc-gold)", marginBottom: 6 }}>{Icons.trophy}</div>
          <p style={{ fontSize: 11, fontWeight: 600 }}>Gold Tier</p>
          <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>2x draw entries</p>
        </div>
      </div>
    </div>
  );
}


/* ── Profile Screen ── */
function ProfileScreen() {
  return (
    <div className="screen-content" style={{ padding: "0 16px" }}>
      <div style={{ height: 54 }} />

      {/* Profile Header */}
      <div style={{ textAlign: "center", marginBottom: 24 }}>
        <div style={{
          width: 72, height: 72, borderRadius: "50%", margin: "0 auto 12px",
          background: "linear-gradient(135deg, #F59E0B, #FBBF24)",
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "white", fontSize: 24, fontWeight: 700,
          boxShadow: "0 4px 12px rgba(245,158,11,0.3)"
        }}>W</div>
        <p style={{ fontSize: 18, fontWeight: 700 }}>Warren S.</p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 4, marginTop: 4 }}>
          <div style={{ color: "#F59E0B" }}>{Icons.star}</div>
          <span style={{ fontSize: 12, fontWeight: 600, color: "#F59E0B" }}>Gold Member</span>
        </div>
        <p style={{ fontSize: 11, color: "var(--cc-text-muted)", marginTop: 4 }}>Member since Jan 2026</p>
      </div>

      {/* Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
        {[
          { label: "Draws Entered", value: "23" },
          { label: "Total Won", value: "$50" },
          { label: "Streak", value: "7 wks" },
        ].map((s) => (
          <div key={s.label} className="card" style={{ textAlign: "center", padding: "12px 8px" }}>
            <p style={{ fontSize: 18, fontWeight: 700 }}>{s.value}</p>
            <p style={{ fontSize: 10, color: "var(--cc-text-muted)" }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Settings */}
      <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 10 }}>Settings</p>
      <div className="card" style={{ marginBottom: 20 }}>
        {[
          { label: "Account Details", icon: Icons.user },
          { label: "Notifications", icon: Icons.bell },
          { label: "Security", icon: Icons.shield },
          { label: "Preferences", icon: Icons.settings },
        ].map((item, i) => (
          <div key={i} style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "12px 0",
            borderBottom: i < 3 ? "1px solid var(--cc-border)" : "none"
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ color: "var(--cc-text-secondary)", width: 20, height: 20 }}>{item.icon}</div>
              <span style={{ fontSize: 13, fontWeight: 500 }}>{item.label}</span>
            </div>
            <div style={{ color: "var(--cc-text-muted)" }}>{Icons.chevron}</div>
          </div>
        ))}
      </div>

      {/* Referral */}
      <div className="card" style={{
        background: "linear-gradient(135deg, #FFF7ED, #FEF3C7)",
        marginBottom: 20, textAlign: "center"
      }}>
        <p style={{ fontSize: 14, fontWeight: 600, marginBottom: 4 }}>Invite Friends</p>
        <p style={{ fontSize: 12, color: "var(--cc-text-secondary)", marginBottom: 12 }}>Earn 50 SweepCoins per referral</p>
        <button style={{
          padding: "10px 24px", borderRadius: 10,
          background: "var(--cc-orange)", color: "white",
          fontWeight: 600, fontSize: 13, border: "none", cursor: "pointer"
        }}>Share Invite Link</button>
      </div>
    </div>
  );
}


/* ── Enter Modal ── */
function EnterModal({ onClose }: { onClose: () => void }) {
  return (
    <div style={{
      position: "absolute", inset: 0, zIndex: 60,
      background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "flex-end"
    }} onClick={onClose}>
      <div style={{
        background: "white", borderRadius: "24px 24px 0 0",
        padding: "24px 20px 40px", width: "100%"
      }} onClick={e => e.stopPropagation()}>
        <div style={{ width: 40, height: 4, borderRadius: 2, background: "var(--cc-border)", margin: "0 auto 20px" }} />
        <p style={{ fontSize: 20, fontWeight: 700, textAlign: "center", marginBottom: 4 }}>Enter Draw</p>
        <p style={{ fontSize: 13, color: "var(--cc-text-secondary)", textAlign: "center", marginBottom: 20 }}>Choose how many entries</p>
        {[
          { entries: 1, cost: 25, popular: false },
          { entries: 5, cost: 100, popular: true },
          { entries: 10, cost: 175, popular: false },
        ].map((opt) => (
          <div key={opt.entries} style={{
            display: "flex", justifyContent: "space-between", alignItems: "center",
            padding: "14px 16px", borderRadius: 12, marginBottom: 10,
            border: opt.popular ? "2px solid var(--cc-orange)" : "1px solid var(--cc-border)",
            background: opt.popular ? "#FFF7ED" : "white", cursor: "pointer"
          }}>
            <div>
              <p style={{ fontSize: 14, fontWeight: 600 }}>{opt.entries} {opt.entries === 1 ? "Entry" : "Entries"}</p>
              <p style={{ fontSize: 11, color: "var(--cc-text-muted)" }}>{opt.cost} SweepCoins</p>
            </div>
            {opt.popular && <span style={{ fontSize: 10, fontWeight: 600, color: "var(--cc-orange)", background: "#FFEDD5", padding: "3px 8px", borderRadius: 6 }}>BEST VALUE</span>}
          </div>
        ))}
        <button style={{
          width: "100%", padding: "14px", borderRadius: 14, marginTop: 8,
          background: "linear-gradient(135deg, var(--cc-orange), var(--cc-orange-light))",
          color: "white", fontWeight: 600, fontSize: 15, border: "none", cursor: "pointer"
        }}>Confirm Entry</button>
      </div>
    </div>
  );
}

/* ── Main App ── */
export default function ClubCoinPreview() {
  const [tab, setTab] = useState("home");
  const [showEnter, setShowEnter] = useState(false);

  const handleTab = (t: string) => {
    if (t === "enter") {
      setShowEnter(true);
    } else {
      setTab(t);
      setShowEnter(false);
    }
  };

  return (
    <main style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "40px 20px", minHeight: "100vh" }}>
      <h1 style={{ fontSize: 28, fontWeight: 700, marginBottom: 4 }}>ClubCoin</h1>
      <p style={{ fontSize: 14, color: "var(--cc-text-secondary)", marginBottom: 32 }}>iOS App Preview</p>

      <div className="phone-frame">
        {tab === "home" && <HomeScreen />}
        {tab === "draws" && <DrawsScreen />}
        {tab === "savings" && <SavingsScreen />}
        {tab === "profile" && <ProfileScreen />}
        {showEnter && <EnterModal onClose={() => setShowEnter(false)} />}
        <TabBar active={tab} onSelect={handleTab} />
      </div>

      <p style={{ fontSize: 12, color: "var(--cc-text-muted)", marginTop: 24 }}>
        Interactive preview · Tap tabs to navigate
      </p>
    </main>
  );
}
