export interface ProjectItem {
  id: string;
  category: 'ml' | 'verification' | 'systems';
  categoryLabel: string;
  title: string;
  repoUrl?: string;
  ciUrl?: string;
  ciLabel?: string;
  badge: string;
  summary: string;
  bullets: string[];
  callout?: string;
  tags: string[];
}

export interface BenchmarkRow {
  system: string;
  environment: string;
  result: string;
}

export const PROFILE = {
  name: 'Aswin V',
  handle: '@opptunist',
  role: 'AI Systems Engineer · Inference Tooling, Deterministic Verification & Enterprise Automation',
  tagline:
    'I build lean inference kernels, fail-closed RAG verification tools, and enterprise automation pipelines—and benchmark every claim against realistic baselines and failure modes.',
  location: 'Chennai, India · Open to Remote / Relocation',
  emailPrimary: 'theopp.tunist@gmail.com',
  emailSecondary: 'aswinmc761@gmail.com',
  phone: '+91-6379480623',
  githubUrl: 'https://github.com/opptunist',
  linkedinUrl: 'https://www.linkedin.com/in/aswin-vincent-raj-a47630452/',
  naukriNote: '4+ Years Production Automation (CMA CGM / CEVA Logistics)',
  awardBanner:
    'CMA CGM Eureka Award — Idea of the Year (Nov 2026) for slashing payroll & USA billing workload from 4.0 FTE to 0.5 FTE (87.5% reduction) · 2023 GEM Award Winner',
};

export const HERO_STATS = [
  {
    value: '4.0 → 0.5 FTE',
    label: '87.5% enterprise workload reduction (CMA CGM Eureka Award, Nov 2026)',
  },
  {
    value: '3.54×–3.61×',
    label: 'Hadamard-W4 DiT compression + 1.09×–1.13× BF16 kernel on Blackwell MIG',
  },
  {
    value: '100% / 100%',
    label: 'Sub-1B CPU tool calling (40/40 benchmark & 24/24 holdout via aii-tools-lab)',
  },
  {
    value: '6 CI-Green Repos',
    label: 'aii-w4-swap · aii-verifier · aii-tools-lab · aii-context-kit · aii-local-search · aii-fts5-memory',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'aii-b2b-mcp-suite',
    category: 'systems',
    categoryLabel: 'Systems & SaaS',
    title: 'Zero-Key B2B Intelligence Suite — 3 Apify Pay-Per-Event + Hosted MCP Actors',
    repoUrl: 'https://apify.com/opptunist/aii-sec-filing-intel',
    badge: 'Apify Store · FastMCP · 256 MB RAM · $0 API Cost',
    summary:
      'Three zero-proxy, zero-browser public-data intelligence Actors that join 3–4 official APIs per call into compact agent-ready verdicts with SHA-256 provenance receipts (Batch + Hosted /mcp + REST).',
    bullets: [
      'SEC Filing & Risk Signal Radar (aii-sec-filing-intel · $0.005/company): Joins SEC EDGAR tickers, submissions, decoded 8-K item codes, NT late-filing notices, and XBRL financials (caught live NVDA NT 10-Q + $215.94B FY revenue, +65.47% YoY).',
      'OSS Supply-Chain & CVE Risk Gate (aii-pkg-supplychain-audit · $0.004/pkg): Joins OSV.dev CVEs, npm/PyPI metadata & downloads, license checks, and OpenSSF Scorecard into ALLOW/REVIEW/BLOCK gates with exact upgrade hints.',
      'B2B Domain Trust & Vendor X-Ray (aii-domain-trust-radar · $0.006/domain): Joins RDAP age/registrar, Cloudflare DoH DNS (MX/SPF/DMARC/CAA), crt.sh CT subdomains, live HTTPS security headers, and /llms.txt probes.',
    ],
    tags: ['Apify Actors', 'FastMCP', 'SEC EDGAR', 'OSV.dev', 'RDAP / DoH', 'SHA-256 Receipts'],
  },
  {
    id: 'aii-w4-swap',
    category: 'ml',
    categoryLabel: 'ML & Kernels',
    title: 'aii-w4-swap & ComfyUI-Aii-W4 — 4-Bit Hadamard-SVDQuant + SQLite LoRA Hot-Swap',
    repoUrl: 'https://github.com/opptunist/aii-w4-swap',
    ciUrl: 'https://github.com/opptunist/aii-w4-swap/actions/runs/47312977305',
    ciLabel: 'CI #2 Passed (34s)',
    badge: 'PyTorch · Triton · SQLite · ComfyUI',
    summary:
      'Packs Diffusion Transformer linear layers into 4-bit Hadamard H_64 residual nibbles with a rank-r SVD branch and hot-swaps Diffusers/Kohya LoRAs from SQLite without repacking quantized base weights.',
    bullets: [
      'FP8 Tensor Core Dispatch (Blackwell MIG CC 12.0): Column-major Triton unpack into torch._scaled_mm delivered 1.09x vs BF16 (0.792 ms vs 0.863 ms) on (4096, 3840, 3840) and 1.13x (1.675 ms vs 1.890 ms) on (4096, 3840, 10240), with 3.54x–3.61x weight compression and 19.74–19.76 dB SNR.',
      'Zero-Repack SQLite Hot-Swap: Indexed 1,000 adapters into a 160.0 KB SQLite DB and swapped 240 layers in 23.27 ms (Blackwell) / 66.43 ms (Kaggle T4); includes .safetensors CLI indexer, ZipLoRA-Ortho merging, ComfyUI custom nodes, and reproducible Colab L4 notebook.',
    ],
    callout:
      'Documented limits: small-batch M=64 runs at 0.48x BF16 due to Python wrapper overhead, and Turing sm_75 (T4) falls back to associative_dequant at 0.57x–0.77x FP16.',
    tags: ['PyTorch', 'Triton', 'FP8 _scaled_mm', 'ComfyUI', 'SQLite', 'Diffusers'],
  },
  {
    id: 'aii-verifier',
    category: 'verification',
    categoryLabel: 'Verification & Search',
    title: 'aii-verifier v0.2.0 — RAG Sufficiency Gate, Tool Span Gate & Audit Harness',
    repoUrl: 'https://github.com/opptunist/aii-verifier',
    ciUrl: 'https://github.com/opptunist/aii-verifier/actions/runs/47693366164',
    ciLabel: 'CI #15 Passed (11s)',
    badge: 'Python Stdlib · pip install -e .',
    summary:
      'Zero-dependency typed Python package (38 unit tests) combining Pillar-1 RAG sufficiency gating (judge) and Pillar-2 tool-call span verification (verify_tool_call) with audit/drift CLI suites.',
    bullets: [
      'Sufficiency & Tool-Call Gates: benchmark.py scores 76.2% certified precision (84.8% decoy rejection) vs 45.5% first-span baseline; tool_gate rejects ungrounded dates, invented moduli, computed deltas, overflow repeat counts, and non-math words before tool execution.',
      'Cryptographic Receipts & Governance: append-only SHA-256 hash-chained JSONL logs (3/3 tamper attacks detected), fail-closed task harness (11/11 guarantees), and mechanical provenance/retired-claim linter (onboard.py).',
    ],
    callout:
      'Self-audit discipline: identified and retired earlier inflated copy-policy evals (27.6% exact match vs 100.0% deterministic lookup baseline) and containment-echo checks.',
    tags: ['Python Stdlib', 'RAG Verification', 'SHA-256 Hash Chain', 'Drift CI', 'Eval Design'],
  },
  {
    id: 'aii-tools-lab',
    category: 'verification',
    categoryLabel: 'Verification & Search',
    title: 'aii-tools-lab — Two-Stage Tool Router, Isolated Cards & Span Grounding (100% on 0.8B CPU)',
    repoUrl: 'https://github.com/opptunist/aii-tools-lab',
    ciUrl: 'https://github.com/opptunist/aii-tools-lab/actions/runs/47699852407',
    ciLabel: 'CI #1 Passed (10s)',
    badge: 'Python Stdlib · Qwen3.5-0.8B CPU',
    summary:
      'Controlled v3–v10 Kaggle CPU ablation proving decoupled routing + single-tool cards + span-grounding gates lift sub-1B CPU tool calling from 32.5% to 100.0% with zero execution errors.',
    bullets: [
      'Decoupled Two-Stage Architecture: separating Stage-1 tool classification from isolated Stage-2 slot cards doubled Qwen2.5-0.5B single-shot accuracy (32.5% → 60.0%) and cut errors from 24 to 6 before any model upgrade.',
      '100% Benchmark & Holdout Proof (v10): Qwen3.5-0.8B-Q5_K_M (0.89s CPU load) reached 40/40 (100.0%) on the v3 suite and 24/24 (100.0%) on unseen holdout items across 8 categories (0 errors, 738.6s total).',
    ],
    callout:
      'Negative ablation (v7): inline routing few-shots inside the 0.8B router bled surface tokens across tools and regressed accuracy from 85.0% to 80.0%; removing them restored 100% routing.',
    tags: ['Tool Calling', 'Span Grounding', 'Qwen3.5-0.8B', 'Kaggle CPU', 'Ablation Study'],
  },
  {
    id: 'aii-context-kit',
    category: 'systems',
    categoryLabel: 'Systems & SaaS',
    title: 'aii-context-kit — OS-Locked File Memory, SHA-256 Receipts & Multi-Process Proof',
    repoUrl: 'https://github.com/opptunist/aii-context-kit',
    ciUrl: 'https://github.com/opptunist/aii-context-kit/actions/runs/47700646045',
    ciLabel: 'CI #1 Passed (18s)',
    badge: 'Python Stdlib · msvcrt / fcntl',
    summary:
      'Zero-dependency file-native session memory and fail-closed agent governance kit tested under multi-process OS races (5/5 adversarial proof claims held).',
    bullets: [
      'Serialised OS-Locked Append (writer.py): closes concurrent open("a") append data loss (0/10 losses at 8 & 16 processes vs 3/10 losses on raw append); paired with optimistic-SHA state.py (8/8 checks) and file mutex lock.py (9/9 checks).',
      'Tamper-Evident Receipts & Task Harness: SHA-256 hash-chained logs detect edits, deletions, and reordering (3/3 attacks), while harness.py enforces exit-0 acceptance gates and check budgets (11/11 guarantees).',
    ],
    tags: ['File Mutex', 'OS Advisory Lock', 'SHA-256', 'Agent Governance', 'Python Stdlib'],
  },
  {
    id: 'aii-local-search',
    category: 'verification',
    categoryLabel: 'Verification & Search',
    title: 'aii-local-search — Zero-Paid-API Search Service, SSRF-Safe Extractor & Fact Ingestion',
    repoUrl: 'https://github.com/opptunist/aii-local-search',
    ciUrl: 'https://github.com/opptunist/aii-local-search/actions/runs/47441957668',
    ciLabel: 'CI #1 Passed (19s)',
    badge: 'FastAPI · SQLite · Trafilatura · Wikidata',
    summary:
      'FastAPI local web search and structured-fact retrieval sidecar built to replace per-query paid search APIs with bounded latency and fail-open chat-path resilience.',
    bullets: [
      'Multi-Engine Search & Cache: combines ddgs and Bing HTML base64 redirect unwrapping under an 8s ceiling, 30 req/min rate limiter, and SQLite TTL cache—never raising HTTP 500 onto live chat requests.',
      'SSRF Hardening & Structured Clients: resolves target hostnames via socket.getaddrinfo to block loopback, private RFC-1918, and 169.254.169.254 cloud metadata IPs prior to extraction; pairs GLiNER entity spans with literal-connective matching and Wikipedia, Wikidata, and GDELT clients.',
    ],
    tags: ['FastAPI', 'SSRF Guard', 'Trafilatura', 'Wikidata SPARQL', 'GDELT', 'SQLite'],
  },
  {
    id: 'aii-fts5-memory',
    category: 'verification',
    categoryLabel: 'Verification & Search',
    title: 'aii-fts5-memory — Zero-Daemon SQLite FTS5 Markdown Recall CLI',
    repoUrl: 'https://github.com/opptunist/aii-fts5-memory',
    ciUrl: 'https://github.com/opptunist/aii-fts5-memory/actions/runs/47427668899',
    ciLabel: 'CI #1 Passed (16s)',
    badge: 'Python Stdlib · SQLite FTS5 · BM25',
    summary:
      'Single-file, zero-dependency Markdown memory indexer compiling an ephemeral in-memory Porter/Unicode61 FTS5 index per query to return exact file:line citations.',
    bullets: [
      'Zero Daemon Overhead: eliminates vector DB servers and stale embedding caches for project knowledge and agent workspace logs.',
      'Scaled FTS5 Foundations: derived from the retrieval engine tested up to 99.2% R@1 on 9,310 Wikipedia facts and 97.2% R@1 on 55,061 Common Crawl facts (330.7 B/fact, 4,019 facts/s ingest).',
    ],
    tags: ['SQLite FTS5', 'BM25', 'Python Stdlib', 'CLI Tooling'],
  },
  {
    id: 'aii-go-and-tenantry',
    category: 'systems',
    categoryLabel: 'Systems & SaaS',
    title: 'Aii-go Sovereign Runtime, Tenantry PostgreSQL RLS SaaS & AiiNative KMP',
    badge: 'Go 1.26 · Next.js 16 · PostgreSQL RLS · Kotlin KMP',
    summary:
      'Full-stack production engineering spanning a single-binary Go AI backend, a multi-tenant B2B SaaS platform with database-enforced tenant isolation, and a Kotlin Multiplatform Android app.',
    bullets: [
      'Aii-go Sovereign Backend: single-package Go 1.26 server (~170 files, 3 direct dependencies, 81+ routes) compiling to a 20.8 MB binary backed by pure-Go modernc.org/sqlite, free-first BYOK routing, and Linux cross-compilation verified.',
      'Tenantry Multi-Tenant B2B SaaS: Next.js 16 + PostgreSQL modular monolith (scrypt auth, 4-role RBAC, Stripe idempotent webhooks, audit trail) enforcing forced Row-Level Security policies (tsc exit 0, 6/6 verify-db.mjs isolation checks, 12/12 Vitest tests passing).',
      'AiiNative Android Companion: Kotlin Multiplatform app compiled and signed into a 91.52 MiB APK on Kaggle CPU (7m 36s, exit 0) with AES-256-GCM key storage and bundled SQLite assets.',
    ],
    tags: ['Go', 'TypeScript', 'Next.js', 'PostgreSQL RLS', 'Stripe Webhooks', 'Kotlin KMP'],
  },
];

export const BENCHMARKS: BenchmarkRow[] = [
  {
    system: 'aii-w4-swap DiT GEMM (4096×3840×10240)',
    environment: 'HF PRO ZeroGPU (Blackwell MIG CC 12.0)',
    result: '1.675 ms vs 1.890 ms BF16 (1.13× speedup), 3.61× compression',
  },
  {
    system: 'aii-w4-swap 240-Layer SQLite Hot-Swap',
    environment: 'Blackwell MIG / Kaggle Tesla T4',
    result: '23.27 ms (Blackwell) · 66.43 ms (T4) · 160.0 KB DB (1,000 adapters)',
  },
  {
    system: 'aii_verifier Package Benchmark & Sufficiency v2',
    environment: 'Python Stdlib (38 unit tests · 22 benchmark items)',
    result: '76.2% precision vs 45.5% baseline · 84.8% decoy rejection · 100.0% (20/20) multi-numeral',
  },
  {
    system: 'aii-tools-lab Two-Stage Caller + Grounding Gate (v10)',
    environment: 'Kaggle CPU (Qwen3.5-0.8B-Q5_K_M · 0.89s load)',
    result: '40/40 (100.0%) v3 suite & 24/24 (100.0%) holdout · up from 32.5% monolithic baseline',
  },
  {
    system: 'aii-context-kit Multi-Process Adversarial Proof',
    environment: 'Windows & Ubuntu CI (8–16 racing OS processes)',
    result: '5/5 proof claims held · 0/10 locked-append losses vs 3/10 raw open("a") losses',
  },
  {
    system: 'Common Crawl SQLite FTS5 Ingest & Search',
    environment: 'Kaggle CPU (55,061 facts)',
    result: '97.2% R@1 · 330.7 B/fact storage · 4,019 facts/s ingest',
  },
  {
    system: 'Tenantry PostgreSQL RLS + Vitest Suite',
    environment: 'Local Node.js / Embedded PGlite',
    result: 'tsc exit 0 · 6/6 RLS & webhook isolation checks · 12/12 Vitest tests',
  },
  {
    system: 'CMA CGM / CEVA Payroll & Billing Automation',
    environment: 'Enterprise Production (Dec 2021–Present)',
    result: '4.0 FTE → 0.5 FTE (87.5% workload reduction), Eureka Award Nov 2026',
  },
];

export const EXPERIENCE = {
  title: 'Senior Officer — CMA CGM Global Business Services (CEVA Logistics Division)',
  period: 'Dec 2021 – Present (4+ Years) · Chennai, India',
  bullets: [
    'CMA CGM Eureka — Idea of the Year (Nov 2026): Architected and deployed end-to-end RPA and validation pipelines across CEVA payroll and USA operational billing (Cargowise, OFS), cutting manual workload from 4.0 FTE to 0.5 FTE (87.5% reduction).',
    'Automated SOP Audit Engine (IDP): Built an ABBYY Vantage + Automation Anywhere validation pipeline extracting required shipping and regulatory fields from SOPs, flagging missing/invalid entries, routing one-click approval workflows, and syncing database updates.',
    'SOP Governance & Operational Analytics: Engineered interactive Power BI dashboards, Power Automate flows, SharePoint trackers, and Python/VBA automation eliminating approval bottlenecks across global clients (3M, Cummins); earned the 2023 GEM Award.',
  ],
};

export const SKILL_GROUPS = [
  {
    name: 'ML, Quantization & GPU Kernels',
    items:
      'Python, PyTorch, Triton (Custom GPU Kernels), W4 → FP8 (_scaled_mm), Hadamard-SVDQuant (H_64), Low-Rank SVD, ZipLoRA-Ortho Merging, Diffusers / PEFT / Kohya .safetensors, ComfyUI Custom Nodes, llama.cpp / GGUF, Kaggle GPU (Tesla T4), Hugging Face ZeroGPU (Blackwell MIG)',
  },
  {
    name: 'RAG Verification, Retrieval & Search',
    items:
      'Deterministic Sufficiency Gating, SQLite FTS5 (Porter/Unicode61, BM25), GLiNER2 + Connective Triple Extraction, Multi-Engine Search (ddgs, Trafilatura, BeautifulSoup4), Wikipedia / Wikidata SPARQL / GDELT APIs, SHA-256 Hash-Chained Receipts, Fail-Closed Agent Harnesses, Drift CI',
  },
  {
    name: 'Systems, Backend, Frontend & Mobile',
    items:
      'Go 1.26 (Single-Binary Microservices, modernc.org/sqlite, Concurrent BYOK Routing), FastAPI, Uvicorn, Pydantic, TypeScript, React 18/19, Next.js 16, Astro 7, Tailwind CSS, Radix UI, TanStack Table, Recharts, Drizzle ORM, Rust (Tauri 2), Kotlin Multiplatform, Jetpack Compose, Android Room',
  },
  {
    name: 'Databases, Security & DevOps',
    items:
      'PostgreSQL (Forced Row-Level Security / RLS, Multi-Tenant Isolation, PGlite), SQLite (WAL, Factor Banks), scrypt Auth, Stripe Idempotent Webhooks, SSRF IP-Resolution Guards, AES-256-GCM, GitHub Actions CI/CD, Docker, Vitest, Python unittest, Linux',
  },
  {
    name: 'Enterprise Automation, IDP & Analytics',
    items:
      'Robotic Process Automation (RPA), ABBYY Vantage (IDP), Automation Anywhere, Microsoft Power Automate, Power BI, SharePoint Workflow Automation, Advanced Excel & VBA Macros, Logistics Operations (Cargowise, OFS), SOP Governance, FTE Optimization',
  },
];

export const EDUCATION = [
  'B.C.A. (Bachelor of Computer Applications) — Patrician College of Arts and Science, University of Madras (2018–2021, 70%)',
  'Class XII (HSC, 2018) & Class X (SSLC, 2016) — Government ADW Higher Secondary School, Moulivakkam (TN State Board · 761/1200 [63.4%] · 439/500 [87.8%])',
  'Certifications: Google Certified Data Analyst · SAP Business One: Production & Logistics · Big Data & Entrepreneurship Development (NSIC)',
  'Honors: CMA CGM Eureka Award (Nov 2026) · CEVA GEM Award (2023) · State Level Gold Medalist, Cognizant GK Competition (2014)',
];

export const FEATURED_BOOK = {
  kicker: '00 // PUBLISHED FIELD MANUAL · 64 PAGES · CHAPTERS 00–14',
  title: 'The Constraint-Breaker Playbook',
  subtitle:
    'How to Build Verified AI Systems, W4→FP8 GPU Kernels, Rust DSP & Real Products From Zero Local GPUs — With Failed Benchmarks & Audit Receipts.',
  gumroadUrl: 'https://tunist.gumroad.com/l/constraint-breaker-playbook',
  linkedinPostUrl: 'https://www.linkedin.com/feed/update/urn:li:share:7536888532561444865/',
  priceTag: '$9.99 Digital Edition',
  formatsNote: 'Includes 64-page Web PDF, reflowable Kindle EPUB, HTML & verification guide · KDP Print launching next',
  highlights: [
    '91.52 MiB signed Android APK compiled on free Kaggle CPU (7m 36s)',
    '0.8B CPU tool calling: 32.5% → 100.0% (40/40 dev, 24/24 unseen holdout)',
    'Wan 2.2 28B MoE (54.5 → 15.1 GB) via W4→FP8 Triton kernels (1.64×–2.03× vs BF16)',
    'ArchTune Rust DSP: 0 heap allocations proven across 4,000 audio callbacks',
    'Rule R8 Honesty Audit: 7 retired synthetic claims exposed directly from source code',
  ],
};
