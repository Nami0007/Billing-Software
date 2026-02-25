import { useState } from "react";

// ─── Icons (inline SVG components) ───────────────────────────────────────────
const Icon = ({ d, size = 16, color = "currentColor", ...props }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d={d} />
    </svg>
);

const icons = {
    dashboard: "M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z M9 22V12h6v10",
    billing: "M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8",
    orders: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2 M9 5a2 2 0 002 2h2a2 2 0 002-2 M9 5a2 2 0 012-2h2a2 2 0 012 2",
    inventory: "M20.59 13.41l-7.17 7.17a2 2 0 01-2.83 0L2 12V2h10l8.59 8.59a2 2 0 010 2.82z M7 7h.01",
    reports: "M18 20V10 M12 20V4 M6 20v-6",
    analytics: "M22 12h-4l-3 9L9 3l-3 9H2",
    staff: "M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2 M9 11a4 4 0 100-8 4 4 0 000 8z M23 21v-2a4 4 0 00-3-3.87 M16 3.13a4 4 0 010 7.75",
    integrations: "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5",
    settings: "M12 15a3 3 0 100-6 3 3 0 000 6z M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z",
    sync: "M1 4v6h6 M23 20v-6h-6 M20.49 9A9 9 0 005.64 5.64L1 10 M23 14l-4.64 4.36A9 9 0 013.51 15",
    configure: "M12 20h9 M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z",
    webhook: "M18 8h1a4 4 0 010 8h-1 M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z M6 1v3 M10 1v3 M14 1v3",
    reconnect: "M3 12a9 9 0 109-9 9.75 9.75 0 01-6.74 2.74L3 12",
    chevronDown: "M6 9l6 6 6-6",
    lightning: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
    alert: "M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z M12 9v4 M12 17h.01",
    swiggy: "M5.213 17.51a1.2 1.2 0 100-2.399 1.2 1.2 0 000 2.4z M17.062 13.913a.6.6 0 100-1.2.6.6 0 000 1.2zm-12.75 3.597c.545 0 1-.453.999-1a1 1 0 10-.999 1zm1.26-4.562C11.536 8.5 21 6.848 21 6.848S14.364.5 7.572.5 0 6.136 0 6.136s7.17 11.026 12.008 13.778c1.642.934 3.033.4 3.056-.479.03-.895-1.571-3.155-2.028-3.957-.457-.803-3.692-2.333-3.056-2.583 2-1 2.928 2.375 7.085 1.018z",
    zomato: "M10.5 4a3.5 3.5 0 100 7 3.5 3.5 0 000-7zm-4.75 3.5c0-.98.243-1.896.666-2.709C4.852 5.626 3 7.608 3 10c0 3.038 2.462 5.5 5.5 5.5 1.54 0 2.932-.633 3.928-1.656-2.516-.279-4.59-1.921-5.385-4.22-.596-1.745-.04-3.697 1.207-4.832v-.001A3.493 3.493 0 005.75 7.5zm11.233-.679c-1.353-.984-3.235-.918-4.512.164a3.5 3.5 0 00-1.127 2.397c-.015.176 1.487 1.956 3.472 2.165A5.518 5.518 0 0014.25 10a5.474 5.474 0 00-.022-.491c1.554.432 3.197-.88 3.558-2.501a3.518 3.518 0 00-.803-2.687H16.98z M12 21a9 9 0 110-18 9 9 0 010 18z",
    razorpay: "M16.94 1.25l-2.05 9.07H9.2M2 5.37h15L9 22",
    whatsapp: "M12 2a9 9 0 0 1 7.12 14.5L18 21l-4.5-1.12A9 9 0 1 1 12 2v0zm0.02 1.63a7.37 7.37 0 1 0 3.73 13.73l.36-.2 2.14.54-.56-2.09.2-.37Z",
    sms: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
};

// ─── Data ────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
    { label: "Dashboard", icon: "dashboard", section: "MAIN", active: false },
    { label: "Billing & POS", icon: "billing", section: "MAIN" },
    { label: "Orders", icon: "orders", section: "MAIN" },
    { label: "Inventory", icon: "inventory", section: "MAIN" },
    { label: "Reports", icon: "reports", section: "INSIGHTS" },
    { label: "Analytics", icon: "analytics", section: "INSIGHTS" },
    { label: "Staff", icon: "staff", section: "SYSTEM" },
    { label: "Integrations", icon: "integrations", section: "SYSTEM", active: true },
    { label: "Settings", icon: "settings", section: "SYSTEM" },
];

const INTEGRATIONS = [
    {
        id: "swiggy",
        name: "Swiggy",
        description: "Online food delivery platform",
        initial: "S",
        logo: "https://upload.wikimedia.org/wikipedia/commons/1/13/Swiggy_logo.png",
        color: "#fc8019",
        bg: "#FFECE0",
        status: "disconnected",
        metric: { label: "Orders", value: "—" },
        uptime: { value: "—", color: "#94a3b8" },
        lastSync: "Never",
    },
    {
        id: "zomato",
        name: "Zomato",
        description: "Food delivery & dining out",
        initial: "Z",
        logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Zomato_Logo.svg",
        color: "#E23744",
        bg: "#FEF0F1",
        status: "disconnected",
        metric: { label: "Orders", value: "—" },
        uptime: { value: "—", color: "#94a3b8" },
        lastSync: "Never",
    },
    {
        id: "razorpay",
        name: "Razorpay",
        description: "Payment gateway & processing",
        initial: "R",
        logo: "https://upload.wikimedia.org/wikipedia/commons/8/89/Razorpay_logo.svg",
        color: "#3395FF",
        bg: "#EEF5FF",
        status: "disconnected",
        metric: { label: "Transactions", value: "—" },
        uptime: { value: "—", color: "#94a3b8" },
        lastSync: "Never",
    },
    {
        id: "whatsapp",
        name: "WhatsApp",
        description: "Customer communication & updates",
        initial: "W",
        logo: "https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg",
        color: "#25D366",
        bg: "#EDFBF2",
        status: "disconnected",
        metric: { label: "Messages", value: "—" },
        uptime: { value: "—", color: "#94a3b8" },
        lastSync: "Never",
    },
    {
        id: "sms",
        name: "SMS Invoice",
        description: "Automated invoice delivery via SMS",
        initial: "M",
        logo: "https://upload.wikimedia.org/wikipedia/commons/5/51/IMessage_logo.svg",
        color: "#7C3AED",
        bg: "#F5F0FF",
        status: "disconnected",
        metric: { label: "Sent", value: "—" },
        uptime: { value: "—", color: "#94a3b8" },
        lastSync: "Never",
    },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function NavSection({ title, children }) {
    return (
        <div style={{ marginBottom: 8 }}>
            <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: "0.08em", color: "#64748b", padding: "8px 16px 4px", margin: 0 }}>{title}</p>
            {children}
        </div>
    );
}

function NavItem({ label, iconKey, active, onClick }) {
    return (
        <button
            onClick={onClick}
            style={{
                display: "flex", alignItems: "center", gap: 10, width: "100%",
                padding: "9px 16px", border: "none", background: active ? "rgba(99,102,241,0.12)" : "transparent",
                borderRadius: 8, cursor: "pointer", color: active ? "#818cf8" : "#94a3b8",
                fontSize: 13, fontWeight: active ? 600 : 400, textAlign: "left",
                transition: "all 0.15s ease",
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = active ? "#818cf8" : "#cbd5e1"; }}
            onMouseLeave={e => { e.currentTarget.style.background = active ? "rgba(99,102,241,0.12)" : "transparent"; e.currentTarget.style.color = active ? "#818cf8" : "#94a3b8"; }}
        >
            <Icon d={icons[iconKey]} size={15} />
            <span>{label}</span>
            {active && <span style={{ marginLeft: "auto", width: 6, height: 6, borderRadius: "50%", background: "#818cf8", flexShrink: 0 }} />}
        </button>
    );
}

function StatusBadge({ status }) {
    const cfg = {
        connected: { color: "#22c55e", label: "Connected" },
        error: { color: "#ef4444", label: "Error" },
        disconnected: { color: "#94a3b8", label: "Disconnected" },
    }[status] || { color: "#94a3b8", label: status };
    return (
        <span style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 11, fontWeight: 600, color: cfg.color }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: cfg.color, boxShadow: `0 0 6px ${cfg.color}` }} />
            {cfg.label}
        </span>
    );
}

function IntegrationCard({ integration, onConfigure, onWebhooks, onReconnect }) {
    const [hovered, setHovered] = useState(false);
    const isError = integration.status === "error";

    return (
        <div
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            style={{
                background: "#fff", borderRadius: 12, border: `1px solid ${isError ? "#fecaca" : hovered ? "#e2e8f0" : "#f1f5f9"}`,
                padding: "20px 22px", display: "flex", flexDirection: "column", gap: 16,
                boxShadow: hovered ? "0 4px 20px rgba(0,0,0,0.07)" : "0 1px 3px rgba(0,0,0,0.04)",
                transition: "all 0.2s ease", cursor: "default",
            }}
        >
            {/* Header */}
            <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{
                        width: 40, height: 40, borderRadius: 10, background: integration.bg,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 16, fontWeight: 700, color: integration.color, flexShrink: 0,
                    }}>
                        {integration.logo ? (
                            <img src={integration.logo} alt={integration.name} style={{ width: 24, height: 24, objectFit: "contain" }} />
                        ) : (
                            integration.initial
                        )}
                    </div>
                    <div>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: "#1e293b" }}>{integration.name}</p>
                        <p style={{ margin: "2px 0 0", fontSize: 11, color: "#94a3b8" }}>{integration.description}</p>
                    </div>
                </div>
                <StatusBadge status={integration.status} />
            </div>

            {/* Stats */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                {[
                    { label: integration.metric.label, value: integration.metric.value, color: "#1e293b" },
                    { label: "Uptime", value: integration.uptime.value, color: integration.uptime.color },
                    { label: "Last Sync", value: integration.lastSync, color: "#475569" },
                ].map(stat => (
                    <div key={stat.label}>
                        <p style={{ margin: 0, fontSize: 10, color: "#94a3b8", fontWeight: 500, marginBottom: 3 }}>{stat.label}</p>
                        <p style={{ margin: 0, fontSize: 15, fontWeight: 700, color: stat.color }}>{stat.value}</p>
                    </div>
                ))}
            </div>

            {/* Actions */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                <ActionButton icon="configure" label="Configure" onClick={() => onConfigure(integration)} />
                <ActionButton icon="webhook" label="Webhooks" onClick={() => onWebhooks(integration)} />
            </div>
        </div>
    );
}

function ActionButton({ icon, label, onClick, variant = "ghost" }) {
    const [hov, setHov] = useState(false);
    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setHov(true)}
            onMouseLeave={() => setHov(false)}
            style={{
                display: "flex", alignItems: "center", justifyContent: "center", gap: 6,
                padding: "8px 12px", border: `1px solid ${hov ? "#cbd5e1" : "#e2e8f0"}`,
                borderRadius: 7, background: hov ? "#f8fafc" : "#fff",
                color: "#475569", fontSize: 12, fontWeight: 500, cursor: "pointer",
                transition: "all 0.15s ease",
            }}
        >
            <Icon d={icons[icon]} size={13} />
            {label}
        </button>
    );
}

function TopAlert({ onReconnect }) {
    const [dismissed, setDismissed] = useState(false);
    if (dismissed) return null;
    return (
        <div style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            background: "#fff5f5", border: "1px solid #fecaca", borderRadius: 10,
            padding: "14px 18px", marginBottom: 24, gap: 12,
        }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: "#fee2e2", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Icon d={icons.alert} size={16} color="#ef4444" />
                </div>
                <div>
                    <p style={{ margin: 0, fontSize: 13, fontWeight: 600, color: "#b91c1c" }}>WhatsApp Business connection failed</p>
                    <p style={{ margin: "2px 0 0", fontSize: 11, color: "#ef4444" }}>API token expired — last successful sync 15 min ago</p>
                </div>
            </div>
            <button
                onClick={onReconnect}
                style={{
                    display: "flex", alignItems: "center", gap: 7, padding: "9px 16px",
                    background: "linear-gradient(135deg,#ef4444,#dc2626)", border: "none",
                    borderRadius: 8, color: "#fff", fontSize: 12, fontWeight: 600, cursor: "pointer",
                    boxShadow: "0 2px 8px rgba(239,68,68,0.35)", whiteSpace: "nowrap",
                    transition: "transform 0.15s",
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.03)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
            >
                <Icon d={icons.reconnect} size={13} color="#fff" />
                Reconnect
            </button>
        </div>
    );
}

function TabBar({ tabs, active, onChange }) {
    return (
        <div style={{ display: "flex", gap: 4 }}>
            {tabs.map(t => (
                <button
                    key={t}
                    onClick={() => onChange(t)}
                    style={{
                        padding: "6px 14px", border: "none", borderRadius: 6,
                        background: active === t ? "#fff" : "transparent",
                        color: active === t ? "#1e293b" : "#94a3b8",
                        fontSize: 12, fontWeight: active === t ? 600 : 400, cursor: "pointer",
                        boxShadow: active === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                        transition: "all 0.15s",
                    }}
                >
                    {t}
                </button>
            ))}
        </div>
    );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function IntegrationsDashboard() {
    const [activeNav, setActiveNav] = useState("Integrations");
    const [activeTab, setActiveTab] = useState("Overview");
    const [isSyncing, setIsSyncing] = useState(false);

    const sections = ["MAIN", "INSIGHTS", "SYSTEM"];
    const navBySection = sections.reduce((acc, s) => {
        acc[s] = NAV_ITEMS.filter(n => n.section === s);
        return acc;
    }, {});

    const handleSyncAll = () => {
        setIsSyncing(true);
        setTimeout(() => setIsSyncing(false), 2000);
    };

    return (
        <div style={{ display: "flex", height: "100vh", fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif", background: "#f8fafc", overflow: "hidden" }}>
            {/* ── Sidebar ── */}
            <aside style={{ width: 200, minWidth: 200, background: "#0f172a", display: "flex", flexDirection: "column", borderRight: "1px solid rgba(255,255,255,0.05)" }}>
                {/* Logo */}
                <div style={{ padding: "20px 16px 16px", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, borderRadius: 8, background: "linear-gradient(135deg,#6366f1,#818cf8)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Icon d={icons.lightning} size={16} color="#fff" />
                        </div>
                        <div>
                            <p style={{ margin: 0, fontSize: 13, fontWeight: 700, color: "#f1f5f9" }}>InternProj</p>
                            <p style={{ margin: 0, fontSize: 10, color: "#64748b" }}>Restaurant POS</p>
                        </div>
                    </div>
                </div>

                {/* Nav */}
                <nav style={{ flex: 1, overflowY: "auto", padding: "12px 8px" }}>
                    {sections.map(section => (
                        <NavSection key={section} title={section}>
                            {navBySection[section].map(item => (
                                <NavItem
                                    key={item.label}
                                    label={item.label}
                                    iconKey={item.icon}
                                    active={activeNav === item.label}
                                    onClick={() => setActiveNav(item.label)}
                                />
                            ))}
                        </NavSection>
                    ))}
                </nav>

                {/* User */}
                <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, borderRadius: "50%", background: "linear-gradient(135deg,#6366f1,#a855f7)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 700, color: "#fff", flexShrink: 0 }}>AK</div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                        <p style={{ margin: 0, fontSize: 12, fontWeight: 600, color: "#e2e8f0", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>Amit Kumar</p>
                        <p style={{ margin: 0, fontSize: 10, color: "#64748b" }}>Owner / Admin</p>
                    </div>
                    <Icon d={icons.chevronDown} size={13} color="#64748b" />
                </div>
            </aside>

            {/* ── Main Content ── */}
            <main style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
                {/* Topbar */}
                <header style={{ background: "#fff", borderBottom: "1px solid #f1f5f9", padding: "14px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                        <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Integrations</h1>
                        <TabBar tabs={["Overview", "Platform Orders", "API Health"]} active={activeTab} onChange={setActiveTab} />
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <button
                            onClick={handleSyncAll}
                            style={{
                                display: "flex", alignItems: "center", gap: 6, padding: "7px 14px",
                                background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8,
                                fontSize: 12, fontWeight: 500, color: "#475569", cursor: "pointer",
                                transition: "all 0.15s",
                            }}
                        >
                            <Icon d={icons.sync} size={13} style={{ animation: isSyncing ? "spin 1s linear infinite" : "none" }} />
                            Sync All
                        </button>
                        <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, fontWeight: 600, color: "#22c55e" }}>
                            <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 6px #22c55e" }} />
                            Online
                        </div>
                    </div>
                </header>

                {/* Scrollable Body */}
                <div style={{ flex: 1, overflowY: "auto", padding: "24px 28px" }}>
                    {activeTab === "Overview" && (
                        <>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                                {INTEGRATIONS.map(integration => (
                                    <IntegrationCard
                                        key={integration.id}
                                        integration={integration}
                                        onConfigure={i => alert(`Configure: ${i.name}`)}
                                        onWebhooks={i => alert(`Webhooks: ${i.name}`)}
                                        onReconnect={i => alert(`Reconnect: ${i.name}`)}
                                    />
                                ))}
                            </div>
                        </>
                    )}

                    {activeTab === "Platform Orders" && (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, color: "#94a3b8", fontSize: 14 }}>
                            Platform Orders view — coming soon
                        </div>
                    )}

                    {activeTab === "API Health" && (
                        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: 300, color: "#94a3b8", fontSize: 14 }}>
                            API Health monitoring — coming soon
                        </div>
                    )}
                </div>
            </main>

            <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 4px; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
        </div>
    );
}