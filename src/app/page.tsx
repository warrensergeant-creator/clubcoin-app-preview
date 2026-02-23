"use client";
import { useState, useEffect } from "react";

/* ─── Mock Data (matches iOS MockDataService) ─── */
const user = {
  username: "SatoshiFan42", tier: "Silver", multiplier: 1.5,
  streakDays: 12, totalEntries: 67, sweepCoin: 3,
  treasuryValue: 201.0, clubCoin: 245.5, referralCode: "CLUB42X",
  referralCount: 4, isKYC: false,
};
const btc = { price: 97450, change: 2.34 };
const draws = [
  { id: "g1", tier: "Grand Prize", freq: "Monthly", prize: "1 BTC", date: "Mar 13", entries: 42850, status: "upcoming" },
  { id: "m1", tier: "Major Prize", freq: "Weekly", prize: "0.1 BTC", date: "Feb 27", entries: 12340, status: "upcoming" },
  { id: "f1", tier: "Frequent Prize", freq: "Daily", prize: "0.01 BTC", date: "Today", entries: 3210, status: "upcoming" },
];
const pastDraws = [
  { id: "p1", tier: "Frequent Prize", prize: "0.01 BTC", date: "Feb 22", winner: "@usr_189" },
  { id: "p2", tier: "Major Prize", prize: "0.1 BTC", date: "Feb 20", winner: "@usr_455" },
  { id: "p3", tier: "Grand Prize", prize: "1 BTC", date: "Jan 29", winner: "@usr_722" },
];
const markets = [
  { id: "btc-98k", title: "Will BTC close above $98,000 on Friday?", cat: "Crypto", end: "Feb 28", yes: 62, users: 847, pool: 4200 },
  { id: "eth-btc", title: "Will ETH outperform BTC this week?", cat: "Crypto", end: "Mar 2", yes: 38, users: 523, pool: 2800 },
  { id: "eth-tvl", title: "Will Ethereum TVL exceed $50B by March?", cat: "DeFi", end: "Mar 1", yes: 55, users: 312, pool: 1600 },
  { id: "sol-bnb", title: "Will SOL flip BNB by market cap?", cat: "Markets", end: "Feb 28", yes: 44, users: 689, pool: 3400 },
  { id: "fed-cut", title: "Will the Fed cut rates in March?", cat: "Macro", end: "Mar 19", yes: 29, users: 1240, pool: 6100 },
];
const tierColors: Record<string, string> = {
  Bronze: "#CD7F32", Silver: "#C0C0C0", Gold: "#FFD700", Platinum: "#E5E4E2",
};
const tierBenefits: Record<string, string[]> = {
  Bronze: ["Standard prize draws", "Basic streaks", "Referral bonuses"],
  Silver: ["1.5x prize multiplier", "Reduced fees", "Priority support", "Weekly bonus draws"],
  Gold: ["2x prize multiplier", "Exclusive draws", "Early feature access", "Enhanced analytics"],
  Platinum: ["3x prize multiplier", "VIP draws", "Dedicated support", "Maximum multipliers", "Governance priority"],
};

/* ─── Shared Components ─── */
const Card = ({ children, accent, className = "", onClick }: { children: React.ReactNode; accent?: string; className?: string; onClick?: () => void }) => (
  <div onClick={onClick} className={`relative bg-white rounded-[24px] border border-[#E8E4E0] p-5 shadow-[0_1px_4px_rgba(0,0,0,0.04),0_4px_14px_rgba(0,0,0,0.05)] ${onClick ? "cursor-pointer active:scale-[0.99] transition-transform" : ""} ${className}`}>
    {accent && <div className="absolute top-0 left-0 right-0 h-[3px] rounded-t-[24px]" style={{ background: `linear-gradient(to right, ${accent}, ${accent}88)` }} />}
    {children}
  </div>
);
const Pill = ({ text, color = "#FF641A", filled = false }: { text: string; color?: string; filled?: boolean }) => (
  <span className="inline-block text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full" style={{ color: filled ? "#fff" : color, background: filled ? color : `${color}1A`, border: filled ? "none" : `1px solid ${color}33` }}>{text}</span>
);
const IconBadge = ({ icon, color = "#FF641A", size = 40 }: { icon: string; color?: string; size?: number }) => (
  <div className="flex items-center justify-center rounded-[28%]" style={{ width: size, height: size, background: `${color}1A` }}>
    <span style={{ fontSize: size * 0.45, color }}>{icon}</span>
  </div>
);
const SectionHeader = ({ title, action }: { title: string; action?: string }) => (
  <div className="flex justify-between items-center">
    <span className="text-[13px] font-bold tracking-widest text-[#8A8580] uppercase">{title}</span>
    {action && <span className="text-[12px] font-semibold text-[#FF641A] cursor-pointer">{action}</span>}
  </div>
);
const ProgressBar = ({ progress, color = "#FF641A" }: { progress: number; color?: string }) => (
  <div className="w-full h-1.5 rounded-full bg-[#F8F6F3]">
    <div className="h-full rounded-full transition-all duration-500" style={{ width: `${Math.min(progress * 100, 100)}%`, background: `linear-gradient(to right, ${color}, ${color}CC)` }} />
  </div>
);
const LiveDot = ({ color = "#10B981" }: { color?: string }) => (
  <span className="inline-block w-2 h-2 rounded-full animate-pulse-slow" style={{ background: color, boxShadow: `0 0 6px ${color}80` }} />
);

/* ─── HOME TAB ─── */
function HomeTab() {
  const sparkline = Array.from({ length: 20 }, (_, i) => {
    const base = (i / 19) * 0.6 + 0.2;
    const wave = Math.sin((i + 42) * 0.8) * 0.15;
    return Math.min(Math.max(base + wave, 0.05), 0.95);
  });
  const pathD = sparkline.map((y, i) => `${i === 0 ? "M" : "L"}${(i / 19) * 280},${60 - y * 60}`).join(" ");

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Hero Draw */}
      <Card accent="#FF641A">
        <div className="flex justify-between items-center mb-3">
          <Pill text="Next Draw" color="#FF641A" filled />
          <span className="text-[10px] font-semibold tracking-widest text-[#8A8580]">DAILY</span>
        </div>
        <div className="text-[48px] font-black text-[#1A1A1A] leading-none">0.01 BTC</div>
        <div className="flex items-center gap-2 mt-2"><LiveDot /><span className="text-[17px] font-bold text-[#4B5563]">6h 0m</span></div>
        <div className="border-t border-[#E8E4E0] my-4" />
        <div className="flex justify-between">
          <div><div className="text-[9px] font-semibold tracking-widest text-[#8A8580]">YOUR ENTRIES</div><div className="text-[26px] font-black text-[#1A1A1A]">{user.sweepCoin}</div></div>
          <div className="text-right"><div className="text-[9px] font-semibold tracking-widest text-[#8A8580]">TOTAL POOL</div><div className="text-[26px] font-black text-[#9CA3AF]">{draws[2].entries.toLocaleString()}</div></div>
        </div>
      </Card>

      {/* Portfolio Sparkline */}
      <Card accent="#FF641A">
        <div className="flex justify-between items-start">
          <div><div className="text-[10px] font-semibold tracking-widest text-[#8A8580]">PORTFOLIO</div><div className="text-[32px] font-black text-[#1A1A1A]">${user.treasuryValue.toFixed(2)}</div></div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-[#10B981]"><span className="text-xs font-bold">↑</span><span className="text-sm font-bold">+{btc.change}%</span></div>
            <div className="text-[11px] text-[#8A8580]">BTC ${btc.price.toLocaleString()}</div>
          </div>
        </div>
        <svg viewBox="0 0 280 60" className="w-full h-[60px] mt-3"><path d={pathD} fill="none" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        <div className="flex justify-between items-center mt-2">
          <div className="flex items-center gap-1.5"><span style={{ color: tierColors[user.tier] }}>♛</span><span className="text-[12px] font-semibold text-[#8A8580]">{user.tier} · {user.multiplier}x</span></div>
          <span className="text-[12px] font-semibold text-[#FF641A]">View Details →</span>
        </div>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-2.5">
        {[["🔥", `${user.streakDays}`, "Streak"], ["🎫", `${user.totalEntries}`, "Entries"], ["₿", `$${user.treasuryValue.toFixed(0)}`, "Savings"]].map(([icon, val, label]) => (
          <Card key={label} className="text-center py-4 px-2">
            <div className="text-xl mb-1">{icon}</div>
            <div className="text-lg font-bold text-[#1A1A1A]">{val}</div>
            <div className="text-[11px] text-[#8A8580]">{label}</div>
          </Card>
        ))}
      </div>

      {/* Streak */}
      <Card>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <IconBadge icon="🔥" color="#FF641A" />
            <div><div className="text-[16px] font-bold text-[#1A1A1A]">Daily Streak</div><div className="text-[12px] text-[#8A8580]">7-Day Streak</div></div>
          </div>
          <div className="text-right"><span className="text-[34px] font-black text-[#FF641A]">{user.streakDays}</span><span className="text-[12px] text-[#8A8580] ml-1">days</span></div>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="flex justify-between text-[11px]"><span className="text-[#8A8580]">30-Day Streak</span><span className="font-semibold text-[#FF641A]">18 to go</span></div>
          <ProgressBar progress={12 / 30} />
        </div>
        <div className="border-t border-[#E8E4E0] my-3" />
        <div className="flex justify-between items-center">
          <span className="text-[12px] font-bold text-[#10B981]">✦ +1 entry/day</span>
          <button className="text-[12px] font-bold text-white px-5 py-2 rounded-full bg-gradient-to-r from-[#FF641A] to-[#FFB84D] shadow-[0_4px_8px_rgba(255,100,26,0.25)]">CHECK IN</button>
        </div>
      </Card>

      {/* Prize Tiers */}
      <Card>
        <SectionHeader title="Prize Tiers" />
        <div className="mt-3 space-y-0">
          {[["Grand Prize", "1 BTC", "Monthly", "#FF641A"], ["Major Prize", "0.1 BTC", "Weekly", "#D47B15"], ["Frequent Prize", "0.01 BTC", "Daily", "#10B981"], ["Bonus Prize", "ClubCoin", "Monthly", "#3B82F6"]].map(([name, prize, freq, color], i) => (
            <div key={name}>
              <div className="flex items-center py-2.5">
                <div className="w-[3px] h-9 rounded-full mr-3" style={{ background: color }} />
                <div><div className="text-sm font-semibold text-[#1A1A1A]">{name}</div><div className="text-[11px] text-[#8A8580]">{freq}</div></div>
                <span className="ml-auto text-[15px] font-bold" style={{ color }}>{prize}</span>
              </div>
              {i < 3 && <div className="border-t border-[#E8E4E0]/60" />}
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Draws */}
      <Card>
        <SectionHeader title="Recent Draws" action="See All" />
        <div className="mt-3 space-y-0">
          {pastDraws.map((d, i) => (
            <div key={d.id}>
              <div className="flex items-center gap-3 py-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-sm" style={{ background: "#FF641A1A", color: "#FF641A" }}>🎲</div>
                <div><div className="text-sm font-semibold text-[#1A1A1A]">{d.tier}</div><div className="text-[11px] text-[#8A8580]">{d.date}</div></div>
                <div className="ml-auto text-right"><div className="text-sm font-bold text-[#FF641A]">{d.prize}</div><div className="text-[10px] text-[#9CA3AF]">{d.winner}</div></div>
              </div>
              {i < pastDraws.length - 1 && <div className="border-t border-[#E8E4E0]/60" />}
            </div>
          ))}
        </div>
      </Card>

      <p className="text-center text-[11px] text-[#9CA3AF] pb-24">NO PURCHASE NECESSARY. 18+. See rules.</p>
    </div>
  );
}

/* ─── DRAWS TAB ─── */
function DrawsTab() {
  const [segment, setSegment] = useState(0);
  return (
    <div className="animate-fade-in">
      <h1 className="text-[28px] font-black text-[#1A1A1A] mb-4">Prize Draws</h1>
      <div className="flex bg-[#F8F6F3] rounded-lg p-1 mb-4">
        {["Upcoming", "Results", "My Entries"].map((s, i) => (
          <button key={s} onClick={() => setSegment(i)} className={`flex-1 py-2 text-[13px] font-semibold rounded-md transition-all ${segment === i ? "bg-white text-[#1A1A1A] shadow-sm" : "text-[#8A8580]"}`}>{s}</button>
        ))}
      </div>
      {segment === 0 && <div className="space-y-3">
        {draws.map(d => (
          <Card key={d.id}>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-lg text-white" style={{ background: "#FF641A" }}>🎲</div>
              <div><div className="text-[17px] font-bold text-[#1A1A1A]">{d.tier}</div><div className="text-[13px] text-[#8A8580]">{d.freq}</div></div>
              <div className="ml-auto text-right"><div className="text-[22px] font-bold text-[#FF641A]">{d.prize}</div><div className="text-[12px] text-[#8A8580]">{d.date}</div></div>
            </div>
            <div className="border-t border-[#E8E4E0] my-3" />
            <div className="flex justify-between text-[13px]">
              <span className="text-[#4B5563]">👥 {d.entries.toLocaleString()} entries</span>
              <span className="font-semibold text-[#FF641A]">⏰ {d.date === "Today" ? "6h left" : d.date}</span>
            </div>
          </Card>
        ))}
      </div>}
      {segment === 1 && <div className="space-y-3">
        {pastDraws.map(d => (
          <Card key={d.id}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "#10B9811A", color: "#10B981" }}>🏆</div>
              <div><div className="text-sm font-semibold text-[#1A1A1A]">{d.tier}</div><div className="text-[11px] text-[#8A8580]">{d.date}</div></div>
              <div className="ml-auto text-right"><div className="text-sm font-bold text-[#10B981]">{d.prize}</div><div className="text-[10px] text-[#9CA3AF]">{d.winner}</div></div>
            </div>
          </Card>
        ))}
      </div>}
      {segment === 2 && <Card>
        <div className="flex justify-between items-center"><span className="text-lg font-bold text-[#1A1A1A]">Active Entries</span><span className="font-semibold text-[#FF641A]">{user.sweepCoin} SweepCoin</span></div>
        <p className="text-[13px] text-[#4B5563] mt-2 leading-relaxed">Each SweepCoin represents one entry with equal odds regardless of how it was acquired.</p>
      </Card>}
      {/* AMOE */}
      <Card className="mt-4">
        <div className="flex items-center gap-2 mb-2"><span className="text-[#3B82F6]">✉️</span><span className="text-[16px] font-bold text-[#1A1A1A]">FREE ENTRY</span></div>
        <p className="text-[13px] text-[#4B5563] leading-relaxed mb-3">No purchase necessary. Request a free entry via mail-in Alternative Method of Entry (AMOE). Free entries receive equal odds.</p>
        <button className="w-full py-3.5 font-bold text-[15px] text-[#1A1A1A] border-[1.5px] border-[#E8E4E0] rounded-[14px] bg-white">REQUEST FREE ENTRY</button>
      </Card>
    </div>
  );
}

/* ─── CLUB TAB ─── */
function ClubTab() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-[28px] font-black text-[#1A1A1A] mb-4">My Membership</h1>
      {/* Tier Card */}
      <div className="rounded-[24px] p-6 mb-4 text-white shadow-lg" style={{ background: `linear-gradient(135deg, ${tierColors[user.tier]}, ${tierColors[user.tier]}CC, ${tierColors[user.tier]}88)` }}>
        <div className="flex justify-between">
          <div><div className="text-[10px] font-semibold tracking-widest opacity-70">CURRENT TIER</div><div className="text-[28px] font-black">{user.tier.toUpperCase()}</div></div>
          <div className="text-right"><div className="text-[36px] font-black">{user.multiplier}x</div><div className="text-[10px] font-semibold tracking-widest opacity-70">MULTIPLIER</div></div>
        </div>
      </div>
      {/* Benefits */}
      <Card>
        <SectionHeader title="Your Benefits" />
        <div className="mt-3 space-y-0">
          {(tierBenefits[user.tier] || []).map((b, i) => (
            <div key={b}>
              <div className="flex items-center gap-3 py-2"><span className="text-[#10B981] text-lg">✓</span><span className="text-sm text-[#1A1A1A]">{b}</span></div>
              {i < (tierBenefits[user.tier]?.length || 0) - 1 && <div className="border-t border-[#E8E4E0]/60" />}
            </div>
          ))}
        </div>
      </Card>
      {/* Tier Progress */}
      <Card accent={tierColors.Gold} className="mt-4">
        <SectionHeader title="Next Tier" />
        <div className="flex justify-between items-center mt-3">
          <div><div className="text-lg font-bold text-[#1A1A1A]">Gold</div><div className="text-[12px] text-[#8A8580]">{200 - user.totalEntries} more entries needed</div></div>
          <span className="text-2xl font-black" style={{ color: tierColors.Gold }}>2.0x</span>
        </div>
        <div className="mt-3"><ProgressBar progress={user.totalEntries / 200} color={tierColors.Gold} /></div>
        <div className="flex justify-between text-[11px] text-[#8A8580] mt-1.5"><span>{user.totalEntries} entries</span><span>200 required</span></div>
      </Card>
      {/* Earn Rewards */}
      <Card className="mt-4">
        <SectionHeader title="Earn Rewards" />
        <div className="mt-3 space-y-0">
          {[["🎫", "Enter a prize draw", "2 CLUB", "#FF641A"], ["🔥", "Daily check-in streak", "1–5 CLUB", "#FF641A"], ["👥", "Refer a friend", "10 CLUB", "#3B82F6"], ["✋", "Governance vote", "3 CLUB", "#10B981"]].map(([icon, act, reward, color], i) => (
            <div key={act}>
              <div className="flex items-center gap-3 py-2.5">
                <IconBadge icon={icon} color={color} size={36} />
                <span className="text-[13px] font-semibold text-[#1A1A1A]">{act}</span>
                <span className="ml-auto text-[13px] font-bold" style={{ color }}>{reward}</span>
              </div>
              {i < 3 && <div className="border-t border-[#E8E4E0]/60" />}
            </div>
          ))}
        </div>
      </Card>
      {/* Staking */}
      <Card accent="#10B981" className="mt-4">
        <SectionHeader title="CLUB Staking" />
        <div className="flex justify-between items-center mt-3">
          <div><div className="text-[12px] text-[#8A8580]">Your Stake</div><div className="text-2xl font-black text-[#1A1A1A]">{Math.round(user.clubCoin)} CLUB</div></div>
          <div className="text-right"><div className="text-[12px] text-[#8A8580]">Tier Boost</div><div className="text-xl font-bold text-[#10B981]">{user.multiplier}x</div></div>
        </div>
        <div className="border-t border-[#E8E4E0] my-3" />
        <p className="text-[12px] text-[#8A8580] leading-relaxed">Staking CLUB tokens increases your tier multiplier and unlocks additional benefits.</p>
        <button className="w-full mt-3 py-4 font-bold text-white rounded-[14px] bg-gradient-to-br from-[#FF641A] to-[#FFB84D] shadow-[0_6px_12px_rgba(255,100,26,0.25)]">STAKE CLUB</button>
      </Card>
      {/* Referral */}
      <Card accent="#3B82F6" className="mt-4">
        <div className="flex items-center gap-3 mb-3">
          <IconBadge icon="👥" color="#3B82F6" />
          <div><div className="text-[15px] font-bold text-[#1A1A1A]">Invite Friends</div><div className="text-[12px] text-[#8A8580]">+5 entries each · 10 CLUB reward</div></div>
        </div>
        <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#F8F6F3] border border-[#E8E4E0]/60">
          <div><div className="text-[9px] font-semibold tracking-widest text-[#8A8580]">YOUR CODE</div><div className="text-[22px] font-bold tracking-wider text-[#1A1A1A]">{user.referralCode}</div></div>
          <button className="text-[12px] font-bold text-white px-5 py-2.5 rounded-[10px] bg-[#3B82F6] shadow-[0_4px_8px_rgba(59,130,246,0.25)]">SHARE</button>
        </div>
      </Card>
    </div>
  );
}

/* ─── ARENA TAB ─── */
function ArenaTab() {
  const [cat, setCat] = useState("All");
  const [selectedMarket, setSelectedMarket] = useState<typeof markets[0] | null>(null);
  const [side, setSide] = useState("YES");
  const [stake, setStake] = useState(10);
  const filtered = cat === "All" ? markets : markets.filter(m => m.cat === cat);

  return (
    <div className="animate-fade-in">
      <h1 className="text-[28px] font-black text-[#1A1A1A] mb-4">Prediction Arena</h1>
      {/* Stats */}
      <div className="grid grid-cols-3 gap-2.5 mb-4">
        {[["🎯", "67%", "Accuracy", "#10B981"], ["🏆", "12", "Wins", "#FF641A"], ["#️⃣", "#47", "Rank", "#3B82F6"]].map(([icon, val, label, color]) => (
          <Card key={label} className="text-center py-3 px-2">
            <IconBadge icon={icon} color={color} size={36} /><div className="text-lg font-bold text-[#1A1A1A] mt-1">{val}</div><div className="text-[11px] text-[#8A8580]">{label}</div>
          </Card>
        ))}
      </div>
      {/* Category Pills */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {["All", "Crypto", "DeFi", "Markets", "Macro"].map(c => (
          <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-[12px] font-semibold whitespace-nowrap transition-all ${cat === c ? "bg-[#FF641A] text-white" : "bg-[#F8F6F3] text-[#8A8580] border border-[#E8E4E0]"}`}>{c}</button>
        ))}
      </div>
      {/* Markets */}
      {filtered.map(m => (
        <Card key={m.id} className="mb-3" onClick={() => { setSelectedMarket(m); setSide("YES"); setStake(10); }}>
          <div className="flex justify-between items-center mb-2"><Pill text={m.cat} /><div className="flex items-center gap-1.5"><LiveDot /><span className="text-[11px] text-[#8A8580]">Ends {m.end}</span></div></div>
          <div className="text-[15px] font-semibold text-[#1A1A1A] mb-3">{m.title}</div>
          <div className="flex h-2 rounded overflow-hidden mb-2"><div className="bg-[#10B981]" style={{ width: `${m.yes}%` }} /><div className="bg-[#EF444499]" style={{ width: `${100 - m.yes}%` }} /></div>
          <div className="flex justify-between text-[12px] font-semibold"><span className="text-[#10B981]">● YES {m.yes}%</span><span className="text-[#EF4444]">NO {100 - m.yes}% ●</span></div>
          <div className="border-t border-[#E8E4E0] my-3" />
          <div className="flex justify-between text-[11px] text-[#8A8580]"><span>👥 {m.users}</span><span>{m.pool} pts pooled</span></div>
        </Card>
      ))}
      {/* How It Works */}
      <Card className="mt-1">
        <SectionHeader title="How It Works" />
        <div className="mt-3 space-y-3">
          {[["1", "Pick a market", "Choose from crypto, DeFi, or macro predictions"], ["2", "Stake points", "Use your earned CLUB points to back YES or NO"], ["3", "Win more", "Correct predictions earn from the losing pool"]].map(([num, title, desc]) => (
            <div key={num} className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center text-[18px] font-black text-[#FF641A] bg-[#FF641A1A] shrink-0">{num}</div>
              <div><div className="text-sm font-semibold text-[#1A1A1A]">{title}</div><div className="text-[12px] text-[#8A8580]">{desc}</div></div>
            </div>
          ))}
        </div>
      </Card>

      {/* Prediction Modal */}
      {selectedMarket && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end justify-center" onClick={() => setSelectedMarket(null)}>
          <div className="bg-[#F3F0ED] rounded-t-[24px] w-full max-w-[393px] p-6 animate-fade-in" onClick={e => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4"><span className="text-lg font-bold text-[#1A1A1A]">Predict</span><button onClick={() => setSelectedMarket(null)} className="text-[#8A8580] text-xl">✕</button></div>
            <p className="text-[16px] font-bold text-[#1A1A1A] text-center mb-4">{selectedMarket.title}</p>
            <div className="flex gap-3 mb-4">
              <button onClick={() => setSide("YES")} className={`flex-1 py-4 rounded-[14px] font-bold text-[16px] transition-all ${side === "YES" ? "bg-[#10B981] text-white" : "bg-[#10B9811A] text-[#10B981] border border-[#10B98133]"}`}>YES {selectedMarket.yes}%</button>
              <button onClick={() => setSide("NO")} className={`flex-1 py-4 rounded-[14px] font-bold text-[16px] transition-all ${side === "NO" ? "bg-[#EF4444] text-white" : "bg-[#EF44441A] text-[#EF4444] border border-[#EF444433]"}`}>NO {100 - selectedMarket.yes}%</button>
            </div>
            <div className="p-4 rounded-xl bg-[#F8F6F3] border border-[#E8E4E0] mb-4">
              <div className="flex justify-between mb-2"><span className="text-[10px] font-semibold tracking-widest text-[#8A8580]">STAKE POINTS</span><span className="text-[16px] font-bold text-[#1A1A1A]">{stake} pts</span></div>
              <input type="range" min={5} max={100} step={5} value={stake} onChange={e => setStake(+e.target.value)} className="w-full accent-[#FF641A]" />
            </div>
            <button onClick={() => setSelectedMarket(null)} className="w-full py-4 font-bold text-white rounded-[14px] bg-gradient-to-br from-[#FF641A] to-[#FFB84D] shadow-[0_6px_12px_rgba(255,100,26,0.25)]">CONFIRM PREDICTION</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── MORE TAB ─── */
function MoreTab() {
  return (
    <div className="animate-fade-in">
      <h1 className="text-[28px] font-black text-[#1A1A1A] mb-4">More</h1>
      {/* Profile */}
      <Card>
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-[22px] font-black text-white" style={{ background: `linear-gradient(135deg, ${tierColors[user.tier]}, ${tierColors[user.tier]}88)` }}>S</div>
          <div><div className="text-[17px] font-bold text-[#1A1A1A]">{user.username}</div><div className="flex items-center gap-1.5"><span style={{ color: tierColors[user.tier] }}>♛</span><span className="text-[13px] text-[#8A8580]">{user.tier} Member</span></div></div>
          <span className="ml-auto text-[#8A8580]">›</span>
        </div>
      </Card>
      {/* Savings */}
      <Card accent="#10B981" className="mt-4">
        <div className="flex justify-between items-center">
          <SectionHeader title="Your Savings" />
          <div className="flex items-center gap-1.5"><LiveDot color={btc.change >= 0 ? "#10B981" : "#EF4444"} /><span className="text-[12px] font-semibold" style={{ color: btc.change >= 0 ? "#10B981" : "#EF4444" }}>+{btc.change}%</span></div>
        </div>
        <div className="text-[32px] font-black text-[#1A1A1A] mt-2">${user.treasuryValue.toFixed(2)}</div>
        <div className="flex gap-[3px] h-1.5 mt-3"><div className="flex-1 rounded-full bg-gradient-to-r from-[#FF641A] to-[#FFB84D]" /><div className="flex-1 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#60A5FA]" /></div>
        <div className="flex gap-4 mt-2">
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#FF641A]" /><span className="text-[11px] text-[#4B5563]">BTC 60%</span></div>
          <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-[#3B82F6]" /><span className="text-[11px] text-[#4B5563]">CMC20 40%</span></div>
        </div>
      </Card>
      {/* Feature Grid */}
      <Card className="mt-4 !p-4">
        <SectionHeader title="Features" />
        <div className="grid grid-cols-3 gap-3 mt-3">
          {[["⇄", "Exchange", "#FF641A"], ["✋", "Governance", "#10B981"], ["💡", "Academy", "#3B82F6"], ["📊", "Prices", "#FF641A"], ["%", "Protocol Fees", "#8A8580"], ["🧠", "Bitcoin IQ", "#FFD700"]].map(([icon, title, color]) => (
            <div key={title} className="flex flex-col items-center gap-2 py-3 rounded-xl bg-[#F8F6F3] border border-[#E8E4E0] cursor-pointer hover:border-[#FF641A33] transition-colors">
              <IconBadge icon={icon} color={color} size={42} />
              <span className="text-[11px] font-semibold text-[#1A1A1A]">{title}</span>
            </div>
          ))}
        </div>
      </Card>
      {/* Settings */}
      <Card className="mt-4">
        <SectionHeader title="Settings" />
        <div className="mt-3 space-y-0">
          {[["👤", "Account & KYC"], ["🔔", "Notifications"], ["🔒", "Security"], ["❓", "Help & Support"], ["📄", "Legal & Terms"]].map(([icon, label], i) => (
            <div key={label}>
              <div className="flex items-center gap-3.5 py-3.5 cursor-pointer">
                <span className="text-lg text-[#8A8580] w-6 text-center">{icon}</span>
                <span className="text-sm text-[#1A1A1A]">{label}</span>
                <span className="ml-auto text-[12px] text-[#8A8580]">›</span>
              </div>
              {i < 4 && <div className="border-t border-[#E8E4E0]/60" />}
            </div>
          ))}
        </div>
      </Card>
      <p className="text-center text-[11px] text-[#9CA3AF] mt-4 pb-24">NO PURCHASE NECESSARY. 18+. See rules.</p>
    </div>
  );
}

/* ─── MAIN APP ─── */
const tabs = [
  { id: "home", label: "Home", icon: "⊞" },
  { id: "draws", label: "Draws", icon: "🎫" },
  { id: "club", label: "Club", icon: "♛" },
  { id: "arena", label: "Arena", icon: "🎯" },
  { id: "more", label: "More", icon: "⋯" },
];

export default function App() {
  const [tab, setTab] = useState("home");
  const [notifCount] = useState(2);

  return (
    <div className="w-[393px] h-[852px] bg-[#F3F0ED] rounded-[48px] overflow-hidden relative shadow-2xl border-[8px] border-[#1A1A1A] flex flex-col">
      {/* Status bar */}
      <div className="h-[54px] px-8 flex items-end justify-between pb-2 bg-[#F3F0ED] shrink-0">
        <span className="text-[14px] font-semibold text-[#1A1A1A]">9:41</span>
        <div className="flex gap-1 items-center"><span className="text-[12px] text-[#1A1A1A]">📶</span><span className="text-[12px] text-[#1A1A1A]">🔋</span></div>
      </div>

      {/* Nav bar */}
      {tab === "home" ? (
        <div className="px-4 py-2 flex items-center justify-between bg-[#F3F0ED] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-[34px] h-[34px] rounded-[10px] bg-gradient-to-br from-[#FF641A] to-[#FFB84D] flex items-center justify-center"><span className="text-[12px] font-black text-white">CC</span></div>
            <span className="text-[17px] font-bold tracking-wide text-[#1A1A1A]">CLUBCOIN</span>
          </div>
          <button className="relative">
            <span className="text-lg text-[#4B5563]">🔔</span>
            {notifCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF641A] text-[9px] font-bold text-white flex items-center justify-center">{notifCount}</span>}
          </button>
        </div>
      ) : null}

      {/* Scrollable content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4" style={{ scrollbarWidth: "none" }}>
        {tab === "home" && <HomeTab />}
        {tab === "draws" && <DrawsTab />}
        {tab === "club" && <ClubTab />}
        {tab === "arena" && <ArenaTab />}
        {tab === "more" && <MoreTab />}
      </div>

      {/* Tab Bar */}
      <div className="shrink-0 bg-white shadow-[0_-4px_16px_rgba(0,0,0,0.06)] px-2 pt-2.5 pb-8 flex items-center">
        {tabs.map(t => (
          t.id === "club" ? (
            <button key={t.id} onClick={() => setTab(t.id)} className="flex-1 flex flex-col items-center -mt-8">
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-[22px] shadow-lg transition-all ${tab === "club" ? "bg-gradient-to-br from-[#FF641A] to-[#FFB84D] text-white shadow-[0_4px_14px_rgba(255,100,26,0.3)]" : "bg-gradient-to-br from-[#E8E4E0] to-[#D4CFC9] text-[#8A8580] shadow-[0_4px_8px_rgba(0,0,0,0.08)]"}`}>
                {t.icon}
              </div>
            </button>
          ) : (
            <button key={t.id} onClick={() => setTab(t.id)} className="flex-1 flex flex-col items-center gap-1">
              <span className={`text-[22px] transition-colors ${tab === t.id ? "text-[#FF641A]" : "text-[#8A8580]"}`}>{t.icon}</span>
              <span className={`text-[10px] font-medium transition-colors ${tab === t.id ? "text-[#FF641A]" : "text-[#8A8580]"}`}>{t.label}</span>
            </button>
          )
        ))}
      </div>

      {/* Home indicator */}
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[134px] h-[5px] rounded-full bg-[#1A1A1A]" />
    </div>
  );
}
