# Hi, I'm Aswin V (`@opptunist`)

**AI Systems & Agentic Architecture Engineer · Enterprise Automation Lead** · Chennai, India (`Open to Remote / Relocation`)  
`theopp.tunist@gmail.com` · [Interactive Portfolio & Resume](https://opptunist.github.io/opptunist/) · [Live JARVIS Brain (`26 MCP`)](https://emxea-aii-jarvis-brain.hf.space) · [Hugging Face (`@emxea`)](https://huggingface.co/emxea) · [LinkedIn](https://www.linkedin.com/in/aswin-vincent-raj-a47630452/)

> *"The model weights aren't the bottleneck; unverified state and memory coupling are."*  
> Every benchmark below comes from executed hardware runs (local CPU, 4-core cloud containers, Kaggle T4, HF Pro Blackwell MIG) or enterprise production records—and I document failures and regressions right beside every win.

---

## How I Work

1. **Decouple Reasoning from Memory:** Keep weights tiny (`0.6B–1.7B` or 4-bit) and store facts, adapters, and user memory in fast, inspectable `SQLite FTS5` / sparse SVD tables—no vector-DB infrastructure required.
2. **Falsify Before Claiming:** Keep held-out test splits strictly excluded, measure zero-retrieval baselines first, reject adversarial decoys, and log negative ablations honestly (`v5` reranker drop, `M=64` wrapper overhead).
3. **Fail Closed with Receipts:** Replace brittle substring matching and blind tool calls with structural slot-binding gates (`aii_verifier`) and SHA-256 audit chains.
4. **Ship Under Real Constraints:** Target `4 GB` cloud CPUs (`$0` API cost) and measurable enterprise throughput (`4.0 → 0.5 FTE`).

---

## Open-Source & Cloud Engineering Stack

### 0. `symbiotic-core` · `aii-symbiotic-plugin` · `FrontierOR` Live Agent *(Latest · Dec 27, 2026)*
- **FrontierOR Challenge (`$21k` MIT / Alpha Z, team `opp.tunist`):** Verifier-gated looped reasoning agent (`$0` free LLM waterfall, zero hand edits to generated solvers) moved live score **`0.5886 → 0.6687 → 0.7936`** (`stocksim2026`: **`0.0000 → 0.8481`**, `large_2: 0.9623`; `bodur2017: 0.9994`; `nagy2015: 0.9304`; `barnhart2000: 0.9186`).
- **Paper #3 — Verifier-Gated Looped Reasoning (`5,000` val boards / `5` seeds, Kaggle T4):** Verifier-gated early exit beat entropy-based exit by **`+9.20 pp`** at matched compute and cut loops **`-58.4%`** on converged seeds (`T≤8` OOD `89.35%`). **Honest limit:** loop-specific LoRA (`H1`) tested **null** against shared LoRA at matched parameters (also non-converged seed 3 `0.5%` reported directly).
- **`symbiotic-core` + `aii-symbiotic-plugin` (`8/8` unit tests passing, hooks verified):** Credit-safe LLM router (hard blocks on paid GenAI endpoints + `429` cooldown + Groq TPM clamp), compact `z_t` MAP-Elites loop, co-evolving adversarial decoy critic, bi-temporal `[M]/[F]/[I]/[R]` provenance store, and cross-agent `SKILL.md` / hook / MCP bundle (`Claude Code`, `Antigravity`, `Hermes`, `OpenClaw`, `Cursor`, `Codex`, `pi`).
- **Live Zero-LLM Grounding Verifier MCP (anonymous, `<1 ms`, fail-closed):** `https://aii-verifier-mcp.theopp-tunist.workers.dev/mcp`

### 1. [Aii JARVIS Brain v5.3](https://emxea-aii-jarvis-brain.hf.space) & [`aii-open-agentic-web`](https://github.com/opptunist/aii-open-agentic-web) — Sovereign Agent OS, Formal AST Gate & Browser Agentic Network *(Dec 17, 2026)*
- **Live Cloud Multi-Engine Orchestrator (`emxea-aii-jarvis-brain.hf.space`, `18/18` tests passing):** Unifies `SQLite FTS5` knowledge/ledger (`94` verified `SHA-256` hash-chained receipts), `CaMeL` structural capability security, `LATS UCT MCTS`, `Titans` Surprise Memory, `AlphaEvolve`, `HippoRAG` PPR, `MoA` Council, Neuralese v2 packet compression, **`26` stateless MCP tools (`/mcp`)**, `Google A2A v1.0.0`, and Mobile PWA signed approve/reject push controls.
- **Frontier-First Scout & Machine-Checked Verifier (`frontier_scout.py`):** Injects live prior-art citations into AIDE Depth 0 (`/api/aii/frontier-scout`), enforces AST safety + placeholder scans + safe symbolic inequalities (`verify_formal_certificate` issuing `GATE: PASS | FAIL` inside `DurableStateGraph._node_critic`), and merges per-subproblem outputs (`/api/kaggle/aide-merge`).
- **Browser-Native Open Agentic Web (`MVP 0.3`):** Client-side `Neuro-SAN` declarative network runtime ([live `/agentic-web/` demo](https://emxea-aii-jarvis-brain.hf.space/agentic-web/)) with visitor consent modals, zero-key FTS5 mode, and `sly_data` BYOK isolation.

### 2. [`aii-zero-quota-agent`](https://github.com/opptunist/aii-zero-quota-agent) — 645k SQLite FTS5 + `0.6B–1.7B` SLM + `0`-Quota CPU Agent *(Dec 2026)*
- **2×–5× Accuracy Without Weight Retraining:** Compiled **`645,143` facts** (`HotpotQA`, `SQuAD v2`, `SciQ`, `ARC`, `MMLU`, test splits kept blind) into a **`296.74 MB` `.sqlite.gz`** pack ([HF Dataset](https://huggingface.co/datasets/emxea/aii-frontier-fts5-knowledge), `62.55 ms` warm laptop lookup), lifting `Qwen3-1.7B` on `n=50` held-out suites: **`HotpotQA 8% → 34%`**, **`SQuAD v2 ans 8% → 40%` (`44% +gate`)**, **`SciQ 30% → 58%`**, **`ARC 66% → 72%`**, **`MMLU 34% → 42%`**.
- **Selective Routing (`TARG` + `CRAG`):** Skips unnecessary RAG calls safely via abstention detection, cutting mean prompt tokens **`24.9%–59.6%`** (`0.0%` EM loss on `SciQ`/`MMLU`).
- **Live Cloud CPU Deployment:** Running live inside a `4`-core AMD EPYC, `3,918 MiB` RAM cloud container (`Qwen3-0.6B-Q4_K_M.gguf` via `llama.cpp`) at **`41.6–43.8 tok/s`** with **`~2.5 GiB` RAM free**, **`$0` API quota**, writable `brain.db` persistent user memory, and a **7-tool Stdio MCP server** (`6/6` tests passing).

### 3. [`aii-verifier`](https://github.com/opptunist/aii-verifier) & [`aii-verifier-apify-actor`](https://github.com/opptunist/aii-verifier-apify-actor) — Deterministic RAG Gate, Pre-Execution Tool Gate & SHA-256 Receipts
- Stops naive substring containment traps (**`100.0%`** decoy false-accepts) via distance-weighted structural slot binding: **`84.8%` decoy rejection**, **`76.2%` certified precision (`16/21`)** on `benchmark.py`, lifted Kaggle CPU QA **`51.7% → 81.2%`**, and hit **`100.0%` (`20/20`)** on real multi-numeral notes (`43/43` service integration tests passing alongside pre-execution `tool_gate.py`).

### 4. [`aii-w4-swap`](https://github.com/opptunist/aii-w4-swap) — 4-Bit Hadamard-SVDQuant + SQLite LoRA Hot-Swap
- Packs DiT linear layers into signed 4-bit nibbles in `H_64` Hadamard coordinates + rank-`r` SVD factors (**`3.54×–3.61×` shrink**, `19.74–19.76 dB` SNR).
- Triton `float8_e4m3fn` scratchpad into `torch._scaled_mm` achieves **`1.09×–1.13×` BF16 throughput** at `M=4096` on Blackwell MIG (honest `M=64` limit `0.48×` and T4 fallback `0.57×–0.77×` documented).
- Stores **`1,000` LoRAs in `160.0 KB` SQLite** (`convert_loras_to_sqlite.py`) and hot-swaps **`240` layers in `23.27 ms`** (Blackwell) / **`66.43 ms`** (T4).

### 5. [`aii-local-search`](https://github.com/opptunist/aii-local-search) & [`aii-fts5-memory`](https://github.com/opptunist/aii-fts5-memory) — Local Search, SSRF Extraction & Zero-Daemon Recall
- `aii-local-search`: Zero-paid-API FastAPI multi-engine search (`ddgs`, Bing unwrap, SSRF-hardened Trafilatura extractor, SQLite TTL cache, Wikipedia/Wikidata/GDELT ingest).
- `aii-fts5-memory`: Zero-dependency `SQLite FTS5` Markdown recall CLI (`file:line` citations, no background daemon).

### 6. Fail-Closed Harnesses & Empirical Kaggle R&D (`Aii PLE · Codegeist ShipGate · Aii-go · Tenantry`)
- **`aii-ple-harness` (`5/5` tests OK) & `aii-codegeist-shipgate` (`4/4` tests OK):** 3-role *Planner → Executor → Fail-Closed Verifier* enforcing read-only verifier tool masks & `G=1` numeric/constraint certificates; plus Atlassian Forge PR/Jira/Confluence release gate.
- **Verified Kaggle Empirical Findings:** Falsified leaky Hungarian/Sinkhorn assignment (`+0.107` fake CV vs `0.697` Public LB drop) and validated blind topic centering (`0.3472 → 0.3857`) + early residual probing (`Layer 3 = 0.391` vs `Layer 36 = 0.311`) on *Name That LLM*; cut 48-register DAG ops `310,552 → 279,777 → 124,428` on *Santa 2026*; shipped 60-dps `FP32 → FP64` Soft-to-Rigid certifier (`23.5182061276`) on *Squares in Squares*.
- **`Aii-go` / `Tenantry` / `AiiNative`:** `20.8 MB` single-binary Go `1.26` backend (`3` direct deps, `81+` routes), Next.js + forced PostgreSQL RLS SaaS (`6/6` DB checks, `12/12` tests), and `91.52 MiB` signed Kotlin Multiplatform APK compiled on Kaggle CPU (`AES-256-GCM` + bundled SQLite).

---

## Enterprise Track Record

- **Senior Officer — CMA CGM Global Business Services (CEVA Logistics Division)** *(Dec 2021 – Present)*
  - **CMA CGM Eureka — Idea of the Year (Nov 2026):** Shipped end-to-end payroll and USA operational billing automation, cutting manual workload from **`4.0 FTE` to `0.5 FTE` (`87.5%` reduction)**.
  - **GEM Award — Performer of the Month (2023)** · ABBYY Vantage IDP, Automation Anywhere, Power Automate, Power BI, Python, VBA.
