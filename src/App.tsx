import { motion, type Variants } from "framer-motion";
import {
  ArrowRight,
  ShieldCheck,
  FileSignature,
  KeyRound,
  Network,
  Workflow,
  Database,
  Eye,
  GitBranch,
  ScrollText,
  Layers,
  Server,
  Activity,
  Github,
  Cpu,
  Lock,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
} from "lucide-react";
import type { ComponentType, ReactNode, SVGProps } from "react";

/* -------------------------------------------------------------------------- */
/*  Animation helpers                                                         */
/* -------------------------------------------------------------------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: {
            duration: 0.6,
            delay,
            ease: [0.21, 0.47, 0.32, 0.98],
          },
        },
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Top-level data                                                            */
/* -------------------------------------------------------------------------- */

type LucideIcon = ComponentType<SVGProps<SVGSVGElement>>;

const ACOT_URL = "https://github.com/adamlittleusa/ACOT";

const PROBLEMS: Array<{ icon: LucideIcon; title: string; body: string }> = [
  {
    icon: KeyRound,
    title: "Session identity is not action evidence.",
    body: "OAuth tokens, service accounts, and workload IDs prove a session was authenticated. They do not prove which agent acted, under which configuration, or with what delegated authority.",
  },
  {
    icon: Eye,
    title: "Prompt and tool context are invisible to IAM.",
    body: "Identity systems see the call. They do not see the prompt, retrieved context, tool plan, or model decision path that produced the action — exactly the surface that drives agent risk.",
  },
  {
    icon: ScrollText,
    title: "Compliance teams need regulator-readable proof.",
    body: "Auditors and regulators expect attributable, tamper-evident records: who delegated, what was approved, which policy version applied, and what the gateway decided. Logs alone do not satisfy that bar.",
  },
];

const SOLUTIONS: Array<{ icon: LucideIcon; title: string; body: string }> = [
  {
    icon: ShieldCheck,
    title: "Hosted Trust Broker",
    body: "Multi-tenant issuance, verification, and rotation of agent credentials, manifests, and runtime tokens — operated as a managed control plane.",
  },
  {
    icon: FileSignature,
    title: "Manifest Registry",
    body: "Versioned A-MAN manifests describe each agent's Brain, Persona, and Hands. Every deployment, model swap, and tool grant is captured as a signed change.",
  },
  {
    icon: Lock,
    title: "Prompt-Bound AIF / EAT",
    body: "Runtime tokens cryptographically bind the message, prompt digest, retrieved-context digest, delegated authority, and policy version to the acting agent.",
  },
  {
    icon: Network,
    title: "Gateway Enforcement",
    body: "The ACE Gateway verifies identity, message chain, delegation, and Cedar-based policy on every action — before the tool call, model call, or workflow step runs.",
  },
  {
    icon: Workflow,
    title: "HITL Policy Authoring",
    body: "Human-approved policy workflows, with diffs, reviewers, and version history. Risk and compliance teams own change control without blocking developers.",
  },
  {
    icon: Database,
    title: "Evidence Ledger",
    body: "Tamper-evident record of every gateway decision, ready for SOC investigation, internal audit, and regulator-readable export.",
  },
];

const STEPS: Array<{
  step: string;
  icon: LucideIcon;
  title: string;
  body: string;
}> = [
  {
    step: "01",
    icon: FileSignature,
    title: "Declare",
    body: "A-MAN captures the agent's Brain, Persona, and Hands as a cryptographic manifest — versioned and signed.",
  },
  {
    step: "02",
    icon: Lock,
    title: "Bind",
    body: "AIF / EAT binds each message and action to the manifest, session, context digest, delegated authority, and policy version.",
  },
  {
    step: "03",
    icon: ShieldCheck,
    title: "Enforce",
    body: "The ACE Gateway verifies identity, message chain, delegation, and Cedar policy before the action executes.",
  },
  {
    step: "04",
    icon: ScrollText,
    title: "Prove",
    body: "The Evidence Ledger records signed decision events for audit, investigation, and regulatory reporting.",
  },
];

const ARCHITECTURE_BULLETS: Array<{ icon: LucideIcon; text: string }> = [
  { icon: Layers, text: "Multi-tenant Trust Broker" },
  { icon: GitBranch, text: "Per-agent manifest versioning" },
  { icon: Lock, text: "Prompt and action digest binding" },
  { icon: ShieldCheck, text: "Gateway verification path" },
  { icon: Workflow, text: "Human-approved policy workflow" },
  { icon: Activity, text: "SIEM / SOC-ready event stream" },
  { icon: Cpu, text: "Design-partner telemetry for ATR roadmap" },
];

const ROADMAP: Array<{
  phase: string;
  title: string;
  body: string;
  tone: "blue" | "cyan" | "violet";
}> = [
  {
    phase: "MVP",
    title: "Control plane in production",
    body: "Manifest registry, prompt-bound AIF verification, gateway enforcement, HITL policy authoring, evidence ledger.",
    tone: "blue",
  },
  {
    phase: "Post-seed",
    title: "Telemetry and integrations",
    body: "ATR-ready telemetry, semantic evaluation, behavioral baselines, enterprise integrations.",
    tone: "cyan",
  },
  {
    phase: "Scale",
    title: "Trust operations",
    body: "Hardware attestation, cross-agent federation, topological trust operations.",
    tone: "violet",
  },
];

/* -------------------------------------------------------------------------- */
/*  App                                                                       */
/* -------------------------------------------------------------------------- */

export default function App() {
  return (
    <div className="min-h-screen text-slate-100 antialiased selection:bg-blue-500/30 selection:text-white">
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Architecture />
        <OpenCore />
        <Roadmap />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Nav                                                                       */
/* -------------------------------------------------------------------------- */

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-[#05070d]/70 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2.5">
          <Logo className="h-7 w-7" />
          <div className="flex items-baseline gap-2">
            <span className="text-base font-semibold tracking-tight text-white">
              Intellent
            </span>
            <span className="hidden text-xs font-medium uppercase tracking-[0.18em] text-blue-300/80 sm:inline">
              ACE
            </span>
          </div>
        </a>
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          <a className="hover:text-white" href="#problem">
            Problem
          </a>
          <a className="hover:text-white" href="#solution">
            Solution
          </a>
          <a className="hover:text-white" href="#how">
            How it works
          </a>
          <a className="hover:text-white" href="#architecture">
            Architecture
          </a>
          <a className="hover:text-white" href="#roadmap">
            Roadmap
          </a>
        </nav>
        <div className="flex items-center gap-3">
          <a
            href={ACOT_URL}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-2 text-sm text-slate-300 hover:text-white sm:inline-flex"
          >
            <Github className="h-4 w-4" />
            ACOT
          </a>
          <a href="#contact" className="btn btn-primary text-xs sm:text-sm">
            Request Access
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </header>
  );
}

function Logo({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="logo-g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="14" fill="#0A0F1C" />
      <path
        d="M16 22 L32 14 L48 22 L48 42 L32 50 L16 42 Z"
        fill="none"
        stroke="url(#logo-g)"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="32" cy="32" r="5" fill="url(#logo-g)" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero                                                                      */
/* -------------------------------------------------------------------------- */

function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-grid mask-fade opacity-50" />
      <div className="relative mx-auto max-w-7xl px-6 pb-20 pt-16 sm:pt-24 lg:grid lg:grid-cols-12 lg:gap-12 lg:pb-28 lg:pt-28">
        <motion.div
          className="lg:col-span-6"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          <motion.div
            variants={fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/5 px-3 py-1 text-xs font-medium text-blue-200"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
            Intellent · The Agent Control Environment
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="mt-6 text-balance text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl"
          >
            Agent control for{" "}
            <span className="text-gradient">regulated AI systems.</span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="mt-6 max-w-2xl text-pretty text-base leading-relaxed text-slate-300 sm:text-lg"
          >
            ACE gives enterprises a cryptographic evidence layer for autonomous
            agents: which agent acted, under which approved configuration, using
            which context, on whose authority, against which policy, and with
            what gateway decision.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#contact" className="btn btn-primary">
              Request Design Partner Access
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={ACOT_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              <Github className="h-4 w-4" />
              View ACOT on GitHub
            </a>
          </motion.div>

          <motion.div
            variants={fadeUp}
            className="mt-10 grid max-w-lg grid-cols-3 gap-4 text-xs text-slate-400"
          >
            <div className="border-l border-white/10 pl-3">
              <div className="font-mono text-sm text-white">A-MAN</div>
              <div>Signed manifests</div>
            </div>
            <div className="border-l border-white/10 pl-3">
              <div className="font-mono text-sm text-white">AIF / EAT</div>
              <div>Prompt-bound tokens</div>
            </div>
            <div className="border-l border-white/10 pl-3">
              <div className="font-mono text-sm text-white">Cedar</div>
              <div>Policy enforcement</div>
            </div>
          </motion.div>
        </motion.div>

        <Reveal className="mt-14 lg:col-span-6 lg:mt-0" delay={0.15}>
          <ArchitecturePanel />
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Hero architecture panel                                                   */
/* -------------------------------------------------------------------------- */

function ArchitecturePanel() {
  const nodes: Array<{ icon: LucideIcon; label: string; sub: string }> = [
    { icon: FileSignature, label: "A-MAN Manifest", sub: "Signed agent identity" },
    { icon: Lock, label: "AIF / EAT Token", sub: "Prompt-bound runtime" },
    { icon: ShieldCheck, label: "ACE Gateway", sub: "Cedar policy verify" },
    { icon: Database, label: "Evidence Ledger", sub: "Tamper-evident events" },
    { icon: Activity, label: "Dashboard", sub: "Audit & investigation" },
  ];

  return (
    <div className="card card-pad relative overflow-hidden">
      <div className="absolute inset-0 bg-grid-fine opacity-20 mask-fade" />
      <div className="relative">
        <div className="flex items-center justify-between">
          <div className="eyebrow">Control plane</div>
          <div className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-widest text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399]" />
            Live
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {nodes.map((n, i) => (
            <FlowNode key={n.label} index={i} {...n} last={i === nodes.length - 1} />
          ))}
        </div>

        <div className="mt-6 grid grid-cols-3 gap-2 border-t border-white/5 pt-4 text-[10px] uppercase tracking-widest text-slate-400">
          <div>
            <div className="font-mono text-sm text-white">100%</div>
            <div>Verified actions</div>
          </div>
          <div>
            <div className="font-mono text-sm text-white">v3.2</div>
            <div>Policy version</div>
          </div>
          <div>
            <div className="font-mono text-sm text-white">SOC-ready</div>
            <div>Event stream</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function FlowNode({
  icon: Icon,
  label,
  sub,
  index,
  last,
}: {
  icon: LucideIcon;
  label: string;
  sub: string;
  index: number;
  last: boolean;
}) {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, x: -8 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.08 * index }}
        className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#0F1626]/80 px-3 py-3"
      >
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-300">
          <Icon className="h-4 w-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-sm font-semibold text-white">
            {label}
          </div>
          <div className="truncate text-xs text-slate-400">{sub}</div>
        </div>
        <span className="pill">{`step.${(index + 1).toString().padStart(2, "0")}`}</span>
      </motion.div>
      {!last && (
        <div className="ml-[1.05rem] flex h-5 items-center">
          <div className="h-full w-px bg-gradient-to-b from-blue-400/40 to-cyan-400/20" />
          <ArrowRight className="ml-[-7px] mt-3 h-3 w-3 -rotate-90 text-blue-400/60" />
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Section frame                                                             */
/* -------------------------------------------------------------------------- */

function SectionHeader({
  eyebrow,
  title,
  body,
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  body?: ReactNode;
  align?: "left" | "center";
}) {
  return (
    <div
      className={
        align === "center"
          ? "mx-auto max-w-3xl text-center"
          : "max-w-3xl text-left"
      }
    >
      {eyebrow && <div className="eyebrow">{eyebrow}</div>}
      <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {body && (
        <p className="mt-4 text-pretty text-base leading-relaxed text-slate-300">
          {body}
        </p>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  Problem                                                                   */
/* -------------------------------------------------------------------------- */

function Problem() {
  return (
    <section id="problem" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeader
            eyebrow="The gap"
            title={
              <>
                The agent economy has an{" "}
                <span className="text-gradient">evidence problem.</span>
              </>
            }
            body={
              <>
                Autonomous agents can reason, delegate, call tools, retrieve
                data, and execute workflows. But existing identity systems were
                built to answer "who authenticated?" — not "what governed the
                action?" In regulated environments, that gap becomes an audit,
                security, and governance problem.
              </>
            }
          />
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {PROBLEMS.map(({ icon: Icon, title, body }) => (
            <motion.div key={title} variants={fadeUp} className="card card-pad">
              <div className="flex items-center gap-2 text-rose-300">
                <AlertTriangle className="h-4 w-4" />
                <span className="text-[11px] font-semibold uppercase tracking-widest">
                  Gap
                </span>
              </div>
              <div className="mt-4 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-200">
                <Icon className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Solution                                                                  */
/* -------------------------------------------------------------------------- */

function Solution() {
  return (
    <section id="solution" className="relative border-y border-white/5 bg-[#070b16] py-24 sm:py-28">
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-30 mask-fade" />
      <div className="relative mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeader
            eyebrow="The platform"
            title={
              <>
                ACE turns agent actions into{" "}
                <span className="text-gradient">signed evidence.</span>
              </>
            }
            body={
              <>
                ACE commercializes ACOT's open-source AIF and A-MAN primitives
                into a production control plane for agent governance, runtime
                enforcement, and audit evidence.
              </>
            }
          />
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SOLUTIONS.map(({ icon: Icon, title, body }) => (
            <motion.div
              key={title}
              variants={fadeUp}
              className="card card-pad group"
            >
              <div className="flex items-start justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-blue-400/30 bg-blue-500/10 text-blue-300">
                  <Icon className="h-5 w-5" />
                </div>
                <ChevronRight className="h-4 w-4 translate-x-0 text-slate-500 transition group-hover:translate-x-1 group-hover:text-blue-300" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  How it works                                                              */
/* -------------------------------------------------------------------------- */

function HowItWorks() {
  return (
    <section id="how" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeader
            eyebrow="The flow"
            title={
              <>
                From declared configuration to{" "}
                <span className="text-gradient">governed action.</span>
              </>
            }
            body="Four stages turn an agent deployment into an attributable, policy-bound action with signed evidence."
          />
        </Reveal>

        <div className="relative mt-14">
          {/* Connecting horizontal line on lg+ */}
          <div className="pointer-events-none absolute left-0 right-0 top-[3.25rem] hidden h-px bg-gradient-to-r from-transparent via-blue-500/40 to-transparent lg:block" />

          <motion.ol
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {STEPS.map(({ step, icon: Icon, title, body }) => (
              <motion.li
                key={step}
                variants={fadeUp}
                className="card card-pad relative"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs uppercase tracking-widest text-blue-300">
                    Step {step}
                  </span>
                  <div className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-blue-300">
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">
                  {title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {body}
                </p>
              </motion.li>
            ))}
          </motion.ol>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Architecture                                                              */
/* -------------------------------------------------------------------------- */

function Architecture() {
  return (
    <section
      id="architecture"
      className="relative border-y border-white/5 bg-[#070b16] py-24 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-25 mask-fade" />
      <div className="relative mx-auto max-w-7xl px-6 lg:grid lg:grid-cols-12 lg:gap-12">
        <Reveal className="lg:col-span-5">
          <SectionHeader
            eyebrow="Production-grade"
            title={
              <>
                Built for production governance,{" "}
                <span className="text-gradient">not lab demos.</span>
              </>
            }
            body="ACE is engineered for the constraints regulated enterprises actually live with: change control, evidence portability, multi-tenant operations, and integration with existing security tooling."
          />
          <div className="mt-8 flex flex-wrap gap-2">
            <span className="pill">Multi-tenant</span>
            <span className="pill">Cedar policy</span>
            <span className="pill">Signed events</span>
            <span className="pill">SIEM-ready</span>
          </div>
        </Reveal>

        <Reveal className="mt-12 lg:col-span-7 lg:mt-0" delay={0.1}>
          <div className="card card-pad">
            <ul className="grid gap-3 sm:grid-cols-2">
              {ARCHITECTURE_BULLETS.map(({ icon: Icon, text }) => (
                <li
                  key={text}
                  className="flex items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-3 py-3"
                >
                  <div className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-md border border-blue-400/25 bg-blue-500/10 text-blue-300">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <span className="text-sm text-slate-200">{text}</span>
                </li>
              ))}
            </ul>

            <div className="divider-x my-6" />

            <div className="grid grid-cols-3 gap-4 text-center">
              {[
                { k: "Identity", v: "A-MAN" },
                { k: "Runtime", v: "AIF / EAT" },
                { k: "Policy", v: "Cedar" },
              ].map((m) => (
                <div key={m.k} className="rounded-lg border border-white/5 bg-white/[0.02] p-4">
                  <div className="text-[10px] uppercase tracking-widest text-slate-400">
                    {m.k}
                  </div>
                  <div className="mt-1 font-mono text-sm text-white">{m.v}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Open core                                                                 */
/* -------------------------------------------------------------------------- */

function OpenCore() {
  return (
    <section id="open-core" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="card relative overflow-hidden p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-blue-600/10 blur-3xl" />

          <div className="relative grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-7">
              <div className="eyebrow">Open core</div>
              <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                ACOT proves the primitives.{" "}
                <span className="text-gradient">ACE productionizes them.</span>
              </h2>
              <p className="mt-4 text-pretty text-base leading-relaxed text-slate-300">
                ACOT is the open-source reference implementation for agentic
                identity primitives. ACE is the commercial platform that adds
                enterprise deployment, governance workflow, evidence export,
                dashboarding, credential lifecycle, and production support.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={ACOT_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary"
                >
                  <Github className="h-4 w-4" />
                  View ACOT on GitHub
                </a>
                <a href="#contact" className="btn btn-ghost">
                  Talk to the team
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>

            <Reveal className="lg:col-span-5" delay={0.1}>
              <div className="grid gap-3">
                {[
                  {
                    icon: GitBranch,
                    title: "Open primitives",
                    body: "AIF, EAT, and A-MAN reference code for the broader ecosystem.",
                  },
                  {
                    icon: Server,
                    title: "Production platform",
                    body: "Hosted control plane, lifecycle management, and enterprise support.",
                  },
                  {
                    icon: ShieldCheck,
                    title: "Auditable by design",
                    body: "Signed events, regulator-readable export, SOC-ready streams.",
                  },
                ].map(({ icon: Icon, title, body }) => (
                  <div
                    key={title}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4"
                  >
                    <div className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-blue-400/30 bg-blue-500/10 text-blue-300">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">
                        {title}
                      </div>
                      <div className="text-sm text-slate-400">{body}</div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Roadmap                                                                   */
/* -------------------------------------------------------------------------- */

const TONE_BORDER: Record<"blue" | "cyan" | "violet", string> = {
  blue: "border-blue-400/30",
  cyan: "border-cyan-400/30",
  violet: "border-violet-400/30",
};

const TONE_TEXT: Record<"blue" | "cyan" | "violet", string> = {
  blue: "text-blue-300",
  cyan: "text-cyan-300",
  violet: "text-violet-300",
};

const TONE_BG: Record<"blue" | "cyan" | "violet", string> = {
  blue: "bg-blue-500/10",
  cyan: "bg-cyan-500/10",
  violet: "bg-violet-500/10",
};

function Roadmap() {
  return (
    <section
      id="roadmap"
      className="relative border-y border-white/5 bg-[#070b16] py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-6">
        <Reveal>
          <SectionHeader
            eyebrow="Roadmap"
            title={
              <>
                A pragmatic roadmap{" "}
                <span className="text-gradient">from control to trust.</span>
              </>
            }
            body="Each phase builds on signed primitives and stays within what production teams can adopt today."
          />
        </Reveal>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          variants={stagger}
          className="mt-14 grid gap-5 md:grid-cols-3"
        >
          {ROADMAP.map(({ phase, title, body, tone }) => (
            <motion.div
              key={phase}
              variants={fadeUp}
              className={`card card-pad border ${TONE_BORDER[tone]}`}
            >
              <div
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-widest ${TONE_BG[tone]} ${TONE_TEXT[tone]}`}
              >
                <CheckCircle2 className="h-3 w-3" />
                {phase}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {body}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Final CTA                                                                 */
/* -------------------------------------------------------------------------- */

function FinalCTA() {
  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-5xl px-6">
        <div className="card relative overflow-hidden p-10 text-center sm:p-14">
          <div className="pointer-events-none absolute inset-0 bg-grid-fine opacity-20 mask-fade" />
          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-[60%] -translate-x-1/2 bg-gradient-to-b from-blue-500/20 to-transparent blur-2xl" />

          <div className="relative">
            <div className="eyebrow">Design partner program</div>
            <h2 className="mt-3 text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Building governed autonomy?
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-pretty text-base leading-relaxed text-slate-300">
              We are looking for design partners deploying or evaluating
              autonomous agents in regulated workflows.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:adam.little.usa@gmail.com?subject=Intellent%20ACE%20%E2%80%94%20Design%20Partner%20Inquiry"
                className="btn btn-primary"
              >
                Request Design Partner Access
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={ACOT_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost"
              >
                <Github className="h-4 w-4" />
                View ACOT on GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*  Footer                                                                    */
/* -------------------------------------------------------------------------- */

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-[#05070d]">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="flex items-center gap-2.5">
              <Logo className="h-7 w-7" />
              <span className="text-base font-semibold tracking-tight text-white">
                Intellent
              </span>
            </div>
            <div className="mt-2 text-sm text-slate-400">
              Agent Control Environment
            </div>
            <div className="mt-1 text-sm text-slate-500">
              Open primitives. Production governance. Regulator-readable
              evidence.
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <a href="#problem" className="hover:text-white">
              Problem
            </a>
            <a href="#solution" className="hover:text-white">
              Solution
            </a>
            <a href="#how" className="hover:text-white">
              How it works
            </a>
            <a href="#architecture" className="hover:text-white">
              Architecture
            </a>
            <a href="#roadmap" className="hover:text-white">
              Roadmap
            </a>
            <a
              href={ACOT_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-white"
            >
              <Github className="h-4 w-4" />
              ACOT
            </a>
          </div>
        </div>

        <div className="divider-x my-8" />

        <div className="flex flex-col items-start justify-between gap-3 text-xs text-slate-500 sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} Intellent. All rights reserved.
          </div>
          <div className="font-mono">
            ACE · Agent Control Environment
          </div>
        </div>
      </div>
    </footer>
  );
}
