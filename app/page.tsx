"use client";

import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Bell,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleHelp,
  Clock3,
  CreditCard,
  Download,
  FileText,
  LayoutDashboard,
  Menu,
  MoreHorizontal,
  Plus,
  Search,
  Settings2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wallet,
  X
} from "lucide-react";
import { FormEvent, useEffect, useMemo, useState } from "react";

type Loan = {
  initials: string;
  name: string;
  email: string;
  amount: number;
  date: string;
  status: "Active" | "Pending" | "Overdue" | "Paid";
  color: string;
};

const initialLoans: Loan[] = [
  { initials: "JO", name: "James Okafor", email: "james.okafor@email.com", amount: 12500, date: "Dec 09, 2026", status: "Active", color: "lavender" },
  { initials: "AM", name: "Amara Mensah", email: "amara.mensah@email.com", amount: 8400, date: "Dec 08, 2026", status: "Pending", color: "peach" },
  { initials: "DW", name: "David Williams", email: "david.williams@email.com", amount: 15000, date: "Dec 07, 2026", status: "Overdue", color: "mint" },
  { initials: "FO", name: "Fatima Osei", email: "fatima.osei@email.com", amount: 6200, date: "Dec 06, 2026", status: "Active", color: "blue" },
  { initials: "EK", name: "Emeka Kalu", email: "emeka.kalu@email.com", amount: 9800, date: "Dec 05, 2026", status: "Paid", color: "rose" }
];

const navGroups = [
  {
    title: "WORKSPACE",
    items: [
      { label: "Overview", icon: LayoutDashboard },
      { label: "Loans", icon: BriefcaseBusiness, badge: "12" },
      { label: "Repayments", icon: CreditCard },
      { label: "Clients", icon: Wallet }
    ]
  },
  {
    title: "MANAGE",
    items: [
      { label: "Reports", icon: FileText },
      { label: "Settings", icon: Settings2 }
    ]
  }
];

const chartValues: Record<string, number[]> = {
  "This week": [27, 38, 31, 49, 44, 58, 52, 73, 62, 68, 84, 76],
  "This month": [28, 39, 34, 52, 47, 62, 54, 75, 63, 72, 86, 79],
  "This year": [22, 32, 29, 42, 38, 53, 47, 65, 58, 70, 81, 88]
};

const money = (amount: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(amount);

function Logo() {
  return (
    <div className="brand">
      <div className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 36 36" fill="none">
          <path d="M5 24.5 13.2 16l5.2 5.3L30.7 8.5" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M22.2 8.5h8.5V17" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M6 29h24" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" opacity=".55" />
        </svg>
      </div>
      <span className="brand-name">abinatu<span>ventures</span></span>
    </div>
  );
}

function PortfolioChart({ period }: { period: string }) {
  const values = chartValues[period];
  const points = values.map((value, index) => `${36 + index * 64},${212 - value * 1.75}`).join(" ");
  const area = `36,212 ${points} 740,212`;
  return (
    <div className="chart-wrap">
      <div className="chart-y-labels" aria-hidden="true">
        <span>$50k</span><span>$40k</span><span>$30k</span><span>$20k</span><span>$10k</span><span>$0</span>
      </div>
      <svg className="portfolio-chart" viewBox="0 0 776 232" role="img" aria-label={`Loan portfolio chart for ${period}`}>
        <defs>
          <linearGradient id="chartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#173b67" stopOpacity=".17" />
            <stop offset="100%" stopColor="#173b67" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[22, 60, 98, 136, 174, 212].map((y) => <line key={y} x1="30" x2="750" y1={y} y2={y} stroke="#edf0ee" strokeDasharray="4 5" />)}
        <polygon points={area} fill="url(#chartFill)" />
        <polyline points={points} fill="none" stroke="#173b67" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        {values.map((value, index) => (
          <circle key={index} cx={36 + index * 64} cy={212 - value * 1.75} r="3.5" fill="#fff" stroke="#c5a02f" strokeWidth="2" />
        ))}
      </svg>
      <div className="chart-x-labels">
        {["01", "03", "05", "07", "09", "11", "13", "15", "17", "19", "21", "23"].map((day) => <span key={day}>{day}</span>)}
      </div>
    </div>
  );
}

function DonutChart() {
  return (
    <div className="donut-wrap">
      <div className="donut">
        <div className="donut-center"><span>Total loans</span><strong>248</strong></div>
      </div>
      <div className="donut-legend">
        <div><i className="legend-dot green" /><span>Active</span><strong>156</strong><small>63%</small></div>
        <div><i className="legend-dot yellow" /><span>Pending</span><strong>52</strong><small>21%</small></div>
        <div><i className="legend-dot gray" /><span>Completed</span><strong>40</strong><small>16%</small></div>
      </div>
    </div>
  );
}

export default function Home() {
  const [period, setPeriod] = useState("This month");
  const [activeNav, setActiveNav] = useState("Overview");
  const [loans, setLoans] = useState(initialLoans);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All loans");
  const [showNewLoan, setShowNewLoan] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [today, setToday] = useState("");

  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric"
    }).format(new Date()).toUpperCase());
  }, []);

  const filteredLoans = useMemo(() => loans.filter((loan) => {
    const matchesSearch = `${loan.name} ${loan.email}`.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === "All loans" || loan.status === statusFilter;
    return matchesSearch && matchesStatus;
  }), [loans, search, statusFilter]);

  function submitLoan(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name")).trim();
    const amount = Number(formData.get("amount"));
    if (!name || !Number.isFinite(amount) || amount <= 0) return;
    const nameParts = name.split(/\s+/);
    const newLoan: Loan = {
      initials: nameParts.slice(0, 2).map((part) => part[0]).join("").toUpperCase(),
      name,
      email: String(formData.get("email")).trim() || "No email provided",
      amount,
      date: new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric" }).format(new Date()),
      status: "Pending",
      color: "blue"
    };
    setLoans((current) => [newLoan, ...current]);
    setShowNewLoan(false);
    setToast("Loan application added successfully");
    window.setTimeout(() => setToast(""), 3200);
    event.currentTarget.reset();
  }

  const showSectionNotice = (section: string) => {
    setActiveNav(section);
    if (section !== "Overview") {
      setToast(`${section} workspace selected`);
      window.setTimeout(() => setToast(""), 2400);
    }
    setMobileMenuOpen(false);
  };

  return (
    <main className="app-shell">
      <aside className={`sidebar ${mobileMenuOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-top">
          <Logo />
          <button className="mobile-close icon-button" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu"><X size={19} /></button>
        </div>
        <button className="workspace-switcher">
          <span className="workspace-avatar">AV</span>
          <span className="workspace-copy"><strong>Abinatu Ventures</strong><small>Business account</small></span>
          <ChevronDown size={16} className="workspace-chevron" />
        </button>
        <nav className="side-nav" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.title}>
              <p className="nav-heading">{group.title}</p>
              {group.items.map(({ label, icon: Icon, badge }) => (
                <button key={label} onClick={() => showSectionNotice(label)} className={`nav-link ${activeNav === label ? "nav-link-active" : ""}`}>
                  <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
                  {badge && <span className="nav-badge">{badge}</span>}
                </button>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="support-card">
            <div className="support-icon"><Sparkles size={16} /></div>
            <strong>Need a hand?</strong>
            <p>Our team is here to help you grow.</p>
            <button onClick={() => showSectionNotice("Help center")}>Visit help center <ArrowRight size={14} /></button>
          </div>
          <button className="profile-button">
            <span className="profile-avatar">BO</span>
            <span className="profile-copy"><strong>Baino Okafor</strong><small>Administrator</small></span>
            <MoreHorizontal size={19} className="profile-more" />
          </button>
        </div>
      </aside>

      <section className="main-area">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu icon-button" onClick={() => setMobileMenuOpen(true)} aria-label="Open menu"><Menu size={20} /></button>
            <div className="breadcrumb"><span>Workspace</span><ChevronRight size={14} /><strong>{activeNav}</strong></div>
          </div>
          <div className="topbar-actions">
            <label className="global-search">
              <Search size={16} />
              <input aria-label="Search dashboard" placeholder="Search anything..." onChange={(event) => setSearch(event.target.value)} />
              <kbd>⌘ K</kbd>
            </label>
            <span className="topbar-divider" />
            <button className={`icon-button notification-button ${showNotifications ? "is-selected" : ""}`} onClick={() => setShowNotifications(!showNotifications)} aria-label="Notifications">
              <Bell size={18} /><i />
            </button>
            <span className="topbar-avatar">BO</span>
            {showNotifications && <div className="notification-popover"><strong>You’re all caught up</strong><p>We’ll let you know when something needs your attention.</p></div>}
          </div>
        </header>

        <div className="dashboard-content">
          <div className="welcome-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> {today || "TODAY"}</div>
              <h1>Good morning, Baino <span className="wave">✳</span></h1>
              <p className="welcome-subtitle">Here&apos;s what&apos;s happening with your loans today.</p>
            </div>
            <button className="primary-button" onClick={() => setShowNewLoan(true)}><Plus size={17} /> New loan</button>
          </div>

          <section className="metrics-grid" aria-label="Portfolio summary">
            <article className="metric-card">
              <div className="metric-top"><span className="metric-icon green-icon"><Wallet size={18} /></span><span className="metric-menu"><MoreHorizontal size={19} /></span></div>
              <p className="metric-label">Total portfolio</p>
              <div className="metric-value">$284,650 <span className="metric-change"><ArrowUpRight size={13} /> 12.8%</span></div>
              <div className="metric-foot"><span>Compared to last month</span><span className="sparkline sparkline-green"><svg viewBox="0 0 80 27"><polyline points="0,23 12,17 23,20 34,10 46,14 56,6 67,11 80,2" /></svg></span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-icon blue-icon"><BriefcaseBusiness size={18} /></span><span className="metric-menu"><MoreHorizontal size={19} /></span></div>
              <p className="metric-label">Active loans</p>
              <div className="metric-value">156 <span className="metric-change"><ArrowUpRight size={13} /> 8.2%</span></div>
              <div className="metric-foot"><span>18 loans added this month</span><span className="sparkline sparkline-blue"><svg viewBox="0 0 80 27"><polyline points="0,21 12,19 23,13 34,17 46,8 56,11 67,4 80,2" /></svg></span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-icon amber-icon"><CalendarDays size={18} /></span><span className="metric-menu"><MoreHorizontal size={19} /></span></div>
              <p className="metric-label">Due this month</p>
              <div className="metric-value">$42,380 <span className="metric-neutral">across 64 loans</span></div>
              <div className="metric-foot"><span>Next due in 2 days</span><span className="sparkline sparkline-amber"><svg viewBox="0 0 80 27"><polyline points="0,8 12,11 23,4 34,13 46,8 56,17 67,12 80,22" /></svg></span></div>
            </article>
            <article className="metric-card">
              <div className="metric-top"><span className="metric-icon rose-icon"><ArrowDownRight size={19} /></span><span className="metric-menu"><MoreHorizontal size={19} /></span></div>
              <p className="metric-label">Overdue payments</p>
              <div className="metric-value">$8,240 <span className="metric-down"><ArrowDownRight size={13} /> 3.1%</span></div>
              <div className="metric-foot"><span>Across 12 loans</span><span className="sparkline sparkline-rose"><svg viewBox="0 0 80 27"><polyline points="0,5 12,12 23,8 34,16 46,13 56,20 67,14 80,24" /></svg></span></div>
            </article>
          </section>

          <section className="middle-grid">
            <article className="panel portfolio-panel">
              <div className="panel-heading">
                <div><h2>Portfolio overview</h2><p>Track your lending performance over time</p></div>
                <button className="select-button" onClick={() => setPeriod(period === "This month" ? "This week" : period === "This week" ? "This year" : "This month")}>{period}<ChevronDown size={14} /></button>
              </div>
              <div className="portfolio-total"><strong>$284,650</strong><span className="positive-pill"><ArrowUpRight size={13} /> 12.8%</span><small>vs. previous period</small></div>
              <PortfolioChart period={period} />
            </article>

            <article className="panel distribution-panel">
              <div className="panel-heading">
                <div><h2>Loan distribution</h2><p>By current loan status</p></div>
                <button className="icon-button subtle-icon" aria-label="More loan distribution options"><MoreHorizontal size={19} /></button>
              </div>
              <DonutChart />
              <button className="text-link" onClick={() => showSectionNotice("Loans")}>View all loans <ArrowRight size={14} /></button>
            </article>
          </section>

          <section className="bottom-grid">
            <article className="panel repayments-panel">
              <div className="panel-heading">
                <div><h2>Upcoming repayments</h2><p>Keep an eye on what&apos;s coming in</p></div>
                <button className="text-link" onClick={() => showSectionNotice("Repayments")}>View all <ArrowRight size={14} /></button>
              </div>
              <div className="repayment-list">
                <div className="repayment-row">
                  <div className="repayment-date"><strong>11</strong><span>DEC</span></div><div className="person-info"><span className="person-avatar peach">AM</span><span><strong>Amara Mensah</strong><small>LN-2026-084</small></span></div><div className="repayment-amount"><strong>$1,200</strong><span>Monthly payment</span></div><span className="due-tag due-soon"><Clock3 size={12} /> Tomorrow</span>
                </div>
                <div className="repayment-row">
                  <div className="repayment-date"><strong>13</strong><span>DEC</span></div><div className="person-info"><span className="person-avatar mint">DW</span><span><strong>David Williams</strong><small>LN-2026-071</small></span></div><div className="repayment-amount"><strong>$850</strong><span>Monthly payment</span></div><span className="due-tag">In 3 days</span>
                </div>
                <div className="repayment-row">
                  <div className="repayment-date"><strong>15</strong><span>DEC</span></div><div className="person-info"><span className="person-avatar lavender">JO</span><span><strong>James Okafor</strong><small>LN-2026-068</small></span></div><div className="repayment-amount"><strong>$2,400</strong><span>Monthly payment</span></div><span className="due-tag">In 5 days</span>
                </div>
              </div>
            </article>
            <article className="panel activity-panel">
              <div className="panel-heading">
                <div><h2>Recent activity</h2><p>The latest in your workspace</p></div>
                <button className="icon-button subtle-icon" aria-label="More activity options"><MoreHorizontal size={19} /></button>
              </div>
              <div className="activity-list">
                <div className="activity-item"><span className="activity-icon activity-paid"><Check size={15} /></span><div><p><strong>Fatima Osei</strong> made a repayment</p><small>$620.00 · Loan LN-2024-032</small></div><time>10m ago</time></div>
                <div className="activity-item"><span className="activity-icon activity-new"><Plus size={15} /></span><div><p>New loan application from <strong>Emeka Kalu</strong></p><small>Awaiting your review</small></div><time>1h ago</time></div>
                <div className="activity-item"><span className="activity-icon activity-approved"><ShieldCheck size={15} /></span><div><p>Loan for <strong>James Okafor</strong> was approved</p><small>$12,500.00 · 12 months</small></div><time>3h ago</time></div>
              </div>
            </article>
          </section>

          <section className="panel loans-panel">
            <div className="panel-heading loans-heading">
              <div><h2>Recent loans</h2><p>A quick look at your latest loan activity</p></div>
              <div className="table-actions">
                <label className="table-search"><Search size={15} /><input placeholder="Search loans..." value={search} onChange={(event) => setSearch(event.target.value)} /></label>
                <label className="filter-select"><SlidersHorizontal size={15} /><select aria-label="Filter loans by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}><option>All loans</option><option>Active</option><option>Pending</option><option>Overdue</option><option>Paid</option></select><ChevronDown size={13} /></label>
                <button className="export-button" onClick={() => { setToast("Your loan report is ready to export"); window.setTimeout(() => setToast(""), 2800); }}><Download size={15} /> Export</button>
              </div>
            </div>
            <div className="table-scroll">
              <table>
                <thead><tr><th>CLIENT</th><th>LOAN AMOUNT</th><th>ISSUE DATE</th><th>STATUS</th><th aria-label="Actions" /></tr></thead>
                <tbody>
                  {filteredLoans.length > 0 ? filteredLoans.slice(0, 5).map((loan, index) => (
                    <tr key={`${loan.name}-${index}`}>
                      <td><div className="client-cell"><span className={`person-avatar ${loan.color}`}>{loan.initials}</span><span><strong>{loan.name}</strong><small>{loan.email}</small></span></div></td>
                      <td className="amount-cell">{money(loan.amount)}</td><td className="date-cell">{loan.date}</td>
                      <td><span className={`status-pill status-${loan.status.toLowerCase()}`}><i />{loan.status}</span></td>
                      <td><button className="row-more" aria-label={`More options for ${loan.name}`}><MoreHorizontal size={18} /></button></td>
                    </tr>
                  )) : <tr><td className="empty-state" colSpan={5}>No loans match your search.</td></tr>}
                </tbody>
              </table>
            </div>
            <div className="table-footer"><span>Showing <strong>{filteredLoans.length === 0 ? 0 : 1}-{Math.min(filteredLoans.length, 5)}</strong> of <strong>{filteredLoans.length}</strong> loans</span><div className="pagination"><button aria-label="Previous page" disabled><ChevronLeft size={16} /></button><button className="page-active">1</button><button aria-label="Next page" disabled><ChevronRight size={16} /></button></div></div>
          </section>

          <footer className="page-footer"><span>© 2024 Abinatu Ventures</span><span><a href="#privacy">Privacy</a><a href="#terms">Terms</a><button onClick={() => showSectionNotice("Help center")}><CircleHelp size={13} /> Help center</button></span></footer>
        </div>
      </section>

      {showNewLoan && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShowNewLoan(false); }}>
        <section className="loan-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-heading"><div><span className="modal-icon"><ArrowDownLeft size={18} /></span><h2 id="modal-title">Create a new loan</h2><p>Add a loan application to your portfolio.</p></div><button className="icon-button" onClick={() => setShowNewLoan(false)} aria-label="Close dialog"><X size={19} /></button></div>
          <form onSubmit={submitLoan}>
            <label>Client name<input name="name" placeholder="e.g. Alex Morgan" required autoFocus /></label>
            <label>Email address <span className="optional">(optional)</span><input name="email" type="email" placeholder="alex@example.com" /></label>
            <label>Loan amount<input name="amount" type="number" min="1" step="1" placeholder="5,000" required /></label>
            <div className="modal-note"><ShieldCheck size={15} /> New applications are added with pending status.</div>
            <div className="modal-actions"><button type="button" className="cancel-button" onClick={() => setShowNewLoan(false)}>Cancel</button><button type="submit" className="primary-button">Create loan <ArrowRight size={15} /></button></div>
          </form>
        </section>
      </div>}
      {toast && <div className="toast-message"><span><Check size={15} /></span>{toast}</div>}
    </main>
  );
}
