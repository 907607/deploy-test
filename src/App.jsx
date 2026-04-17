// App.jsx
import React, { useState, useMemo } from "react";

/**
 * This App simulates a "Deployment Analytics" dashboard / marketing page.
 * It contains:
 * - Sticky navbar with section links
 * - Hero with CTA
 * - KPI stats section
 * - Filterable deployments table
 * - Timeline/activity feed
 * - Pricing plans with toggle (monthly/yearly)
 * - FAQ accordion
 * - Footer
 *
 * Everything is in one file for demo purposes; in a real app you’d split
 * each component into its own file.
 */

const NAV_SECTIONS = [
  { id: "hero", label: "Overview" },
  { id: "stats", label: "Metrics" },
  { id: "deployments", label: "Deployments" },
  { id: "timeline", label: "Activity" },
  { id: "pricing", label: "Pricing" },
  { id: "faq", label: "FAQ" },
];

const STATS = [
  {
    id: "deployments",
    label: "Total Deployments",
    value: "1,248",
    delta: "+18% this month",
  },
  {
    id: "buildTime",
    label: "Median Build Time",
    value: "47s",
    delta: "-12% vs last month",
  },
  {
    id: "uptime",
    label: "Uptime",
    value: "99.97%",
    delta: "SLA backed",
  },
  {
    id: "edge",
    label: "Edge Regions",
    value: "38",
    delta: "Global",
  },
];

const MOCK_DEPLOYMENTS = [
  {
    id: "dpl_01",
    project: "marketing-site",
    status: "READY",
    env: "production",
    framework: "Next.js",
    createdAt: "2026-04-15T09:25:00Z",
    durationSec: 39,
    author: "rahul",
  },
  {
    id: "dpl_02",
    project: "blog-platform",
    status: "FAILED",
    env: "preview",
    framework: "Vite",
    createdAt: "2026-04-15T11:10:00Z",
    durationSec: 64,
    author: "rahul",
  },
  {
    id: "dpl_03",
    project: "landing-page",
    status: "BUILDING",
    env: "production",
    framework: "Create React App",
    createdAt: "2026-04-16T06:40:00Z",
    durationSec: null,
    author: "ci-bot",
  },
  {
    id: "dpl_04",
    project: "internal-tools",
    status: "READY",
    env: "staging",
    framework: "Next.js",
    createdAt: "2026-04-14T17:32:00Z",
    durationSec: 55,
    author: "rahul",
  },
];

const TIMELINE = [
  {
    id: 1,
    time: "09:24",
    title: "Production deployment finished",
    description: "marketing-site@main deployed to global edge network.",
    type: "success",
  },
  {
    id: 2,
    time: "09:12",
    title: "Preview build failed",
    description: "blog-platform#134 failed: npm run build exited with code 1.",
    type: "error",
  },
  {
    id: 3,
    time: "08:50",
    title: "Config updated",
    description: "Environment variables updated for internal-tools (staging).",
    type: "info",
  },
  {
    id: 4,
    time: "08:16",
    title: "New project created",
    description: "landing-page connected to GitHub repository.",
    type: "info",
  },
];

const PRICING_PLANS = [
  {
    id: "hobby",
    name: "Hobby",
    description: "Perfect for personal projects and experiments.",
    monthly: 0,
    yearly: 0,
    features: [
      "3 projects",
      "100 deployments / month",
      "Shared build workers",
      "Basic analytics",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    description: "For teams shipping to production every day.",
    monthly: 29,
    yearly: 290,
    recommended: true,
    features: [
      "Unlimited projects",
      "1,000 deployments / month",
      "Dedicated build workers",
      "Advanced analytics & alerts",
      "Email + chat support",
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    description: "Mission‑critical workloads, custom SLAs, and support.",
    monthly: 99,
    yearly: 990,
    features: [
      "Unlimited everything",
      "Custom regions & VPC peering",
      "Audit logs & SSO/SAML",
      "24/7 on‑call support",
    ],
  },
];

const FAQ_ITEMS = [
  {
    q: "How are builds isolated?",
    a: "Every build runs inside a short‑lived, resource‑limited container with no incoming network access. Artifacts are the only thing that leaves the build environment.",
  },
  {
    q: "Can I deploy private Git repositories?",
    a: "Yes. Connect your Git provider and grant repository access; we clone using short‑lived tokens that never leave the build workers.",
  },
  {
    q: "What happens if a deployment fails?",
    a: "Your last successful production deployment stays live. Failed deployments never impact your existing traffic.",
  },
  {
    q: "Do you support monorepos?",
    a: "Yes. You can configure root directories and per‑project build commands for each app in your monorepo.",
  },
];

const STATUS_COLORS = {
  READY: "#16a34a",
  FAILED: "#dc2626",
  BUILDING: "#eab308",
};

const App = () => {
  const [activeSection, setActiveSection] = useState("hero");
  const [deploymentFilter, setDeploymentFilter] = useState("all");
  const [frameworkFilter, setFrameworkFilter] = useState("all");
  const [pricingMode, setPricingMode] = useState("monthly");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const filteredDeployments = useMemo(() => {
    return MOCK_DEPLOYMENTS.filter((d) => {
      if (deploymentFilter !== "all" && d.status !== deploymentFilter) return false;
      if (frameworkFilter !== "all" && d.framework !== frameworkFilter) return false;
      return true;
    });
  }, [deploymentFilter, frameworkFilter]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(id);
    }
  };

  return (
    <div style={styles.page}>
      <Navbar activeSection={activeSection} onNavClick={scrollTo} />

      <main style={styles.main}>
        <HeroSection id="hero" onGetStarted={() => scrollTo("deployments")} />
        <StatsSection id="stats" />
        <DeploymentsSection
          id="deployments"
          deployments={filteredDeployments}
          deploymentFilter={deploymentFilter}
          onDeploymentFilterChange={setDeploymentFilter}
          frameworkFilter={frameworkFilter}
          onFrameworkFilterChange={setFrameworkFilter}
        />
        <TimelineSection id="timeline" />
        <PricingSection
          id="pricing"
          mode={pricingMode}
          onModeChange={setPricingMode}
        />
        <FAQSection
          id="faq"
          openIndex={openFaqIndex}
          onToggle={(idx) =>
            setOpenFaqIndex((current) => (current === idx ? -1 : idx))
          }
        />
      </main>

      <Footer />
    </div>
  );
};

/* ───────────────────────── NAVBAR ───────────────────────── */

const Navbar = ({ activeSection, onNavClick }) => {
  return (
    <header style={styles.navbar}>
      <div style={styles.navbarInner}>
        <div style={styles.brand}>
          <span style={styles.brandLogo}>▲</span>
          <span style={styles.brandText}>Deploy Platform</span>
        </div>
        <nav style={styles.navLinks}>
          {NAV_SECTIONS.map((section) => (
            <button
              key={section.id}
              style={{
                ...styles.navLink,
                color:
                  activeSection === section.id ? "#f97316" : "rgba(255,255,255,0.7)",
              }}
              onClick={() => onNavClick(section.id)}
            >
              {section.label}
            </button>
          ))}
        </nav>
        <div style={styles.navActions}>
          <button style={styles.navSecondaryButton}>Docs</button>
          <button style={styles.navPrimaryButton}>Dashboard</button>
        </div>
      </div>
    </header>
  );
};

/* ───────────────────────── HERO ───────────────────────── */

const HeroSection = ({ id, onGetStarted }) => (
  <section id={id} style={styles.sectionHero}>
    <div style={styles.heroLeft}>
      <div style={styles.heroBadge}>Now shipping global edge deployments</div>
      <h1 style={styles.heroTitle}>
        Deploy anything.
        <br />
        Observe everything.
      </h1>
      <p style={styles.heroSubtitle}>
        A deployment platform for teams who care about build speed, visibility,
        and reliability. Ship your static sites and frontends with zero‑config
        CI, isolated builds, and realtime analytics.
      </p>
      <div style={styles.heroActions}>
        <button style={styles.heroPrimaryButton} onClick={onGetStarted}>
          Get started in 30 seconds
        </button>
        <button style={styles.heroSecondaryButton}>Watch architecture demo</button>
      </div>
      <p style={styles.heroMeta}>
        No credit card required · Free for personal projects · Works with any
        framework
      </p>
    </div>
    <div style={styles.heroRight}>
      <FakeTerminal />
    </div>
  </section>
);

/* ───────────────────────── STATS ───────────────────────── */

const StatsSection = ({ id }) => (
  <section id={id} style={styles.section}>
    <h2 style={styles.sectionTitle}>Deployment metrics at a glance</h2>
    <p style={styles.sectionSubtitle}>
      Understand how your pipeline behaves in production. Every deployment
      surfaces timing, status, and routing impact automatically.
    </p>
    <div style={styles.statsGrid}>
      {STATS.map((stat) => (
        <div key={stat.id} style={styles.statCard}>
          <div style={styles.statLabel}>{stat.label}</div>
          <div style={styles.statValue}>{stat.value}</div>
          <div style={styles.statDelta}>{stat.delta}</div>
        </div>
      ))}
    </div>
  </section>
);

/* ───────────────────────── DEPLOYMENTS TABLE ───────────────────────── */

const DeploymentsSection = ({
  id,
  deployments,
  deploymentFilter,
  onDeploymentFilterChange,
  frameworkFilter,
  onFrameworkFilterChange,
}) => {
  const frameworks = useMemo(
    () => ["all", ...new Set(MOCK_DEPLOYMENTS.map((d) => d.framework))],
    []
  );

  return (
    <section id={id} style={styles.section}>
      <div style={styles.sectionHeaderRow}>
        <div>
          <h2 style={styles.sectionTitle}>Recent deployments</h2>
          <p style={styles.sectionSubtitle}>
            Filter by status and framework to debug failed builds or measure
            improvements over time.
          </p>
        </div>
        <button style={styles.heroPrimaryButton}>New deployment</button>
      </div>

      <div style={styles.filtersRow}>
        <FilterChip
          label="All"
          active={deploymentFilter === "all"}
          onClick={() => onDeploymentFilterChange("all")}
        />
        <FilterChip
          label="Ready"
          active={deploymentFilter === "READY"}
          onClick={() => onDeploymentFilterChange("READY")}
        />
        <FilterChip
          label="Failed"
          active={deploymentFilter === "FAILED"}
          onClick={() => onDeploymentFilterChange("FAILED")}
        />
        <FilterChip
          label="Building"
          active={deploymentFilter === "BUILDING"}
          onClick={() => onDeploymentFilterChange("BUILDING")}
        />
        <span style={{ margin: "0 12px", opacity: 0.6 }}>|</span>
        <span style={{ fontSize: 12, opacity: 0.8, marginRight: 8 }}>
          Framework:
        </span>
        {frameworks.map((fw) => (
          <FilterChip
            key={fw}
            label={fw === "all" ? "Any" : fw}
            active={frameworkFilter === fw}
            onClick={() => onFrameworkFilterChange(fw)}
          />
        ))}
      </div>

      <div style={styles.tableWrapper}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th>Project</th>
              <th>Status</th>
              <th>Env</th>
              <th>Framework</th>
              <th>Duration</th>
              <th>Author</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {deployments.length === 0 ? (
              <tr>
                <td colSpan={7} style={styles.tableEmpty}>
                  No deployments match the current filters.
                </td>
              </tr>
            ) : (
              deployments.map((d) => (
                <tr key={d.id}>
                  <td>
                    <span style={styles.code}>{d.project}</span>
                  </td>
                  <td>
                    <StatusPill status={d.status} />
                  </td>
                  <td>{d.env}</td>
                  <td>{d.framework}</td>
                  <td>{d.durationSec ? `${d.durationSec}s` : "–"}</td>
                  <td>{d.author}</td>
                  <td>{new Date(d.createdAt).toLocaleString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
};

const FilterChip = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    style={{
      padding: "6px 12px",
      borderRadius: 999,
      border: active ? "1px solid #f97316" : "1px solid rgba(255,255,255,0.12)",
      fontSize: 12,
      background: active ? "rgba(249,115,22,0.1)" : "transparent",
      color: active ? "#f97316" : "rgba(255,255,255,0.8)",
      cursor: "pointer",
      marginRight: 8,
    }}
  >
    {label}
  </button>
);

const StatusPill = ({ status }) => (
  <span
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: 12,
      padding: "3px 8px",
      borderRadius: 999,
      backgroundColor: "rgba(15,23,42,0.9)",
      border: `1px solid ${STATUS_COLORS[status] || "#64748b"}`,
      color: STATUS_COLORS[status] || "#e2e8f0",
    }}
  >
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: "50%",
        backgroundColor: STATUS_COLORS[status] || "#64748b",
      }}
    />
    {status}
  </span>
);

/* ───────────────────────── TIMELINE ───────────────────────── */

const TimelineSection = ({ id }) => (
  <section id={id} style={styles.section}>
    <h2 style={styles.sectionTitle}>Activity timeline</h2>
    <p style={styles.sectionSubtitle}>
      Every deployment, configuration change, and environment update appears
      here in chronological order.
    </p>
    <div style={styles.timeline}>
      {TIMELINE.map((item, index) => (
        <div key={item.id} style={styles.timelineItem}>
          <div style={styles.timelineBulletWrapper}>
            <div
              style={{
                ...styles.timelineBullet,
                background:
                  item.type === "success"
                    ? "#16a34a"
                    : item.type === "error"
                    ? "#dc2626"
                    : "#38bdf8",
              }}
            />
            {index !== TIMELINE.length - 1 && <div style={styles.timelineLine} />}
          </div>
          <div style={styles.timelineContent}>
            <div style={styles.timelineHeaderRow}>
              <span style={styles.timelineTime}>{item.time}</span>
              <span style={styles.timelineType}>{item.type.toUpperCase()}</span>
            </div>
            <div style={styles.timelineTitle}>{item.title}</div>
            <div style={styles.timelineDescription}>{item.description}</div>
          </div>
        </div>
      ))}
    </div>
  </section>
);

/* ───────────────────────── PRICING ───────────────────────── */

const PricingSection = ({ id, mode, onModeChange }) => (
  <section id={id} style={styles.section}>
    <h2 style={styles.sectionTitle}>Pricing for every stage</h2>
    <p style={styles.sectionSubtitle}>
      Start for free, upgrade when you need more concurrency, analytics, and
      dedicated support.
    </p>
    <div style={styles.pricingToggleRow}>
      <button
        style={{
          ...styles.toggleButton,
          backgroundColor: mode === "monthly" ? "#0f172a" : "transparent",
        }}
        onClick={() => onModeChange("monthly")}
      >
        Monthly
      </button>
      <button
        style={{
          ...styles.toggleButton,
          backgroundColor: mode === "yearly" ? "#0f172a" : "transparent",
        }}
        onClick={() => onModeChange("yearly")}
      >
        Yearly (2 months free)
      </button>
    </div>
    <div style={styles.pricingGrid}>
      {PRICING_PLANS.map((plan) => {
        const price =
          mode === "monthly"
            ? plan.monthly
            : plan.yearly;
        return (
          <div
            key={plan.id}
            style={{
              ...styles.pricingCard,
              borderColor: plan.recommended ? "#f97316" : "rgba(148,163,184,0.4)",
              boxShadow: plan.recommended
                ? "0 0 0 1px rgba(249,115,22,0.5), 0 25px 50px -12px rgba(15,23,42,0.75)"
                : "0 10px 30px rgba(15,23,42,0.6)",
            }}
          >
            {plan.recommended && (
              <div style={styles.pricingBadge}>Most popular</div>
            )}
            <h3 style={styles.pricingName}>{plan.name}</h3>
            <p style={styles.pricingDescription}>{plan.description}</p>
            <div style={styles.pricingPriceRow}>
              <span style={styles.pricingPrice}>
                {price === 0 ? "Free" : `$${price}`}
              </span>
              {price !== 0 && (
                <span style={styles.pricingPriceUnit}>
                  /{mode === "monthly" ? "month" : "year"}
                </span>
              )}
            </div>
            <ul style={styles.pricingFeatures}>
              {plan.features.map((f) => (
                <li key={f} style={styles.pricingFeatureItem}>
                  <span style={styles.checkIcon}>✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button style={styles.heroPrimaryButton}>Choose plan</button>
          </div>
        );
      })}
    </div>
  </section>
);

/* ───────────────────────── FAQ ───────────────────────── */

const FAQSection = ({ id, openIndex, onToggle }) => (
  <section id={id} style={styles.section}>
    <h2 style={styles.sectionTitle}>Frequently asked questions</h2>
    <p style={styles.sectionSubtitle}>
      Everything you need to know about build isolation, rollbacks, and
      security. Still have questions? Reach out to our team.
    </p>
    <div style={styles.faqList}>
      {FAQ_ITEMS.map((item, idx) => {
        const open = openIndex === idx;
        return (
          <div key={item.q} style={styles.faqItem}>
            <button
              style={styles.faqQuestionRow}
              onClick={() => onToggle(idx)}
            >
              <span style={styles.faqQuestion}>{item.q}</span>
              <span style={styles.faqIcon}>{open ? "−" : "+"}</span>
            </button>
            {open && <p style={styles.faqAnswer}>{item.a}</p>}
          </div>
        );
      })}
    </div>
  </section>
);

/* ───────────────────────── FOOTER ───────────────────────── */

const Footer = () => (
  <footer style={styles.footer}>
    <div style={styles.footerInner}>
      <span style={{ opacity: 0.7 }}>
        © {new Date().getFullYear()} Deploy Platform. All rights reserved.
      </span>
      <div style={{ display: "flex", gap: 16, opacity: 0.8 }}>
        <a href="#privacy" style={styles.footerLink}>
          Privacy
        </a>
        <a href="#terms" style={styles.footerLink}>
          Terms
        </a>
        <a href="#status" style={styles.footerLink}>
          Status
        </a>
        <a href="#github" style={styles.footerLink}>
          GitHub
        </a>
      </div>
    </div>
  </footer>
);

/* ───────────────────────── FAKE TERMINAL ───────────────────────── */

const FakeTerminal = () => {
  return (
    <div style={styles.terminal}>
      <div style={styles.terminalHeader}>
        <span style={styles.terminalDotRed} />
        <span style={styles.terminalDotYellow} />
        <span style={styles.terminalDotGreen} />
        <span style={styles.terminalTitle}>deploy@cli — yarn deploy</span>
      </div>
      <pre style={styles.terminalBody}>
        {`$ git push origin main
✔ Hook: tests passed (23s)
✔ Hook: lint passed (4s)
✔ Linked to project "marketing-site"
✔ Collected static assets

> Building Docker image
  - Installing dependencies
  - Running build command: npm run build
  - Exporting static files

✔ Build finished in 46.7s
✔ Uploading artifacts to global storage
✔ Warming edge cache (38 regions)

Deployment ready at:
https://prod.marketing-site.deploy.app
`}
      </pre>
    </div>
  );
};

/* ───────────────────────── STYLES ───────────────────────── */

const styles = {
  page: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #0f172a 0, #020617 50%, #000 100%)",
    color: "#e5e7eb",
    fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'SF Pro Text', sans-serif",
  },
  main: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "96px 24px 80px",
  },
  navbar: {
    position: "sticky",
    top: 0,
    zIndex: 40,
    backdropFilter: "blur(16px)",
    background: "rgba(2,6,23,0.85)",
    borderBottom: "1px solid rgba(148,163,184,0.25)",
  },
  navbarInner: {
    maxWidth: 1120,
    margin: "0 auto",
    padding: "10px 24px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 24,
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  brandLogo: {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: 24,
    height: 24,
    borderRadius: 999,
    background: "linear-gradient(135deg,#f97316,#facc15)",
    color: "#020617",
    fontWeight: 700,
    fontSize: 12,
  },
  brandText: {
    fontWeight: 600,
    letterSpacing: 0.4,
  },
  navLinks: {
    display: "flex",
    gap: 16,
    flex: 1,
    justifyContent: "center",
  },
  navLink: {
    border: "none",
    background: "transparent",
    fontSize: 13,
    cursor: "pointer",
    padding: "6px 8px",
    borderRadius: 999,
  },
  navActions: {
    display: "flex",
    gap: 8,
  },
  navSecondaryButton: {
    padding: "6px 12px",
    borderRadius: 999,
    border: "1px solid rgba(148,163,184,0.7)",
    background: "transparent",
    color: "rgba(248,250,252,0.9)",
    fontSize: 13,
    cursor: "pointer",
  },
  navPrimaryButton: {
    padding: "6px 12px",
    borderRadius: 999,
    border: "none",
    background: "#f97316",
    color: "#0b1120",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
  },
  sectionHero: {
    display: "grid",
    gridTemplateColumns: "minmax(0, 1.3fr) minmax(0, 1fr)",
    gap: 40,
    alignItems: "center",
    paddingTop: 40,
    paddingBottom: 72,
  },
  heroLeft: {},
  heroRight: {
    display: "flex",
    justifyContent: "center",
  },
  heroBadge: {
    display: "inline-flex",
    padding: "4px 10px",
    borderRadius: 999,
    border: "1px solid rgba(248,250,252,0.15)",
    fontSize: 11,
    letterSpacing: 0.3,
    textTransform: "uppercase",
    marginBottom: 16,
    opacity: 0.9,
  },
  heroTitle: {
    fontSize: 40,
    lineHeight: 1.05,
    fontWeight: 700,
    marginBottom: 16,
  },
  heroSubtitle: {
    fontSize: 15,
    lineHeight: 1.6,
    color: "rgba(148,163,184,0.9)",
    maxWidth: 520,
    marginBottom: 20,
  },
  heroActions: {
    display: "flex",
    gap: 12,
    marginBottom: 12,
    flexWrap: "wrap",
  },
  heroPrimaryButton: {
    padding: "10px 18px",
    borderRadius: 999,
    border: "none",
    background: "#f97316",
    color: "#0b1120",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
  },
  heroSecondaryButton: {
    padding: "9px 16px",
    borderRadius: 999,
    border: "1px solid rgba(148,163,184,0.7)",
    background: "transparent",
    color: "rgba(248,250,252,0.9)",
    fontSize: 14,
    cursor: "pointer",
  },
  heroMeta: {
    fontSize: 12,
    color: "rgba(148,163,184,0.85)",
  },
  section: {
    paddingTop: 56,
    paddingBottom: 56,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 600,
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    color: "rgba(148,163,184,0.9)",
    maxWidth: 520,
    marginBottom: 24,
  },
  statsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(4,minmax(0,1fr))",
    gap: 16,
  },
  statCard: {
    background: "rgba(15,23,42,0.9)",
    borderRadius: 16,
    padding: 16,
    border: "1px solid rgba(148,163,184,0.45)",
  },
  statLabel: {
    fontSize: 12,
    color: "rgba(148,163,184,0.9)",
    marginBottom: 8,
  },
  statValue: {
    fontSize: 22,
    fontWeight: 600,
    marginBottom: 6,
  },
  statDelta: {
    fontSize: 12,
    color: "#22c55e",
  },
  sectionHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "flex-end",
    gap: 16,
    marginBottom: 16,
  },
  filtersRow: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    marginBottom: 16,
  },
  tableWrapper: {
    borderRadius: 12,
    overflow: "hidden",
    border: "1px solid rgba(148,163,184,0.5)",
    background: "rgba(15,23,42,0.9)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: 13,
  },
  tableEmpty: {
    padding: 16,
    textAlign: "center",
    color: "rgba(148,163,184,0.9)",
  },
  code: {
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
    fontSize: 12,
    background: "rgba(15,23,42,0.9)",
    padding: "2px 6px",
    borderRadius: 6,
  },
  timeline: {
    borderRadius: 16,
    padding: 20,
    border: "1px solid rgba(148,163,184,0.5)",
    background: "rgba(15,23,42,0.9)",
  },
  timelineItem: {
    display: "grid",
    gridTemplateColumns: "24px 1fr",
    gap: 16,
  },
  timelineBulletWrapper: {
    position: "relative",
  },
  timelineBullet: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    marginTop: 6,
  },
  timelineLine: {
    position: "absolute",
    top: 20,
    left: 4,
    width: 2,
    bottom: -8,
    background: "rgba(51,65,85,0.9)",
  },
  timelineContent: {
    paddingBottom: 16,
  },
  timelineHeaderRow: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  timelineTime: {
    fontSize: 12,
    color: "rgba(148,163,184,0.9)",
  },
  timelineType: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 0.3,
    color: "rgba(148,163,184,0.8)",
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: 500,
    marginBottom: 2,
  },
  timelineDescription: {
    fontSize: 13,
    color: "rgba(148,163,184,0.9)",
  },
  pricingToggleRow: {
    display: "inline-flex",
    padding: 3,
    borderRadius: 999,
    border: "1px solid rgba(148,163,184,0.6)",
    marginBottom: 24,
  },
  toggleButton: {
    border: "none",
    padding: "6px 14px",
    borderRadius: 999,
    fontSize: 12,
    color: "rgba(248,250,252,0.95)",
    cursor: "pointer",
  },
  pricingGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3,minmax(0,1fr))",
    gap: 18,
  },
  pricingCard: {
    borderRadius: 20,
    padding: 20,
    border: "1px solid rgba(148,163,184,0.4)",
    background:
      "radial-gradient(circle at top left, rgba(248,250,252,0.04), transparent 50%), rgba(15,23,42,0.95)",
    position: "relative",
    display: "flex",
    flexDirection: "column",
    gap: 12,
  },
  pricingBadge: {
    position: "absolute",
    top: 12,
    right: 12,
    fontSize: 10,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    padding: "4px 8px",
    borderRadius: 999,
    background: "rgba(249,115,22,0.1)",
    color: "#fed7aa",
  },
  pricingName: {
    fontSize: 18,
    fontWeight: 600,
  },
  pricingDescription: {
    fontSize: 13,
    color: "rgba(148,163,184,0.9)",
  },
  pricingPriceRow: {
    display: "flex",
    alignItems: "baseline",
    gap: 6,
    marginTop: 4,
    marginBottom: 10,
  },
  pricingPrice: {
    fontSize: 28,
    fontWeight: 700,
  },
  pricingPriceUnit: {
    fontSize: 13,
    color: "rgba(148,163,184,0.9)",
  },
  pricingFeatures: {
    listStyle: "none",
    padding: 0,
    margin: "0 0 12px 0",
    fontSize: 13,
    display: "flex",
    flexDirection: "column",
    gap: 6,
  },
  pricingFeatureItem: {
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  checkIcon: {
    fontSize: 12,
    color: "#22c55e",
  },
  faqList: {
    borderRadius: 16,
    border: "1px solid rgba(148,163,184,0.5)",
    background: "rgba(15,23,42,0.9)",
  },
  faqItem: {
    borderBottom: "1px solid rgba(51,65,85,0.8)",
  },
  faqQuestionRow: {
    width: "100%",
    padding: "12px 16px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: "transparent",
    border: "none",
    cursor: "pointer",
  },
  faqQuestion: {
    textAlign: "left",
    fontSize: 14,
  },
  faqIcon: {
    fontSize: 20,
    opacity: 0.7,
  },
  faqAnswer: {
    padding: "0 16px 12px 16px",
    fontSize: 13,
    color: "rgba(148,163,184,0.9)",
  },
  footer: {
    borderTop: "1px solid rgba(30,64,175,0.6)",
    padding: "16px 24px",
    background: "linear-gradient(to right, #020617, #020617)",
  },
  footerInner: {
    maxWidth: 1120,
    margin: "0 auto",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    fontSize: 12,
  },
  footerLink: {
    color: "rgba(148,163,184,0.9)",
    textDecoration: "none",
  },
  terminal: {
    width: "100%",
    maxWidth: 420,
    borderRadius: 16,
    background: "#020617",
    border: "1px solid rgba(148,163,184,0.8)",
    boxShadow: "0 20px 60px rgba(15,23,42,0.9)",
    overflow: "hidden",
    fontFamily:
      "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
  terminalHeader: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 10px",
    background: "rgba(15,23,42,0.95)",
    borderBottom: "1px solid rgba(30,64,175,0.6)",
    fontSize: 11,
  },
  terminalDotRed: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#f97316",
  },
  terminalDotYellow: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#facc15",
  },
  terminalDotGreen: {
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#22c55e",
  },
  terminalTitle: {
    marginLeft: 8,
    color: "rgba(148,163,184,0.9)",
  },
  terminalBody: {
    padding: 12,
    fontSize: 11,
    color: "#e5e7eb",
    whiteSpace: "pre-wrap",
  },
};

export default App;