# Hi, I'm Aswin V (`@opptunist`)

**AI Systems Engineer & Enterprise Automation Lead** · Chennai, India (`Open to Remote / Relocation`)  
`theopp.tunist@gmail.com` · [Interactive Portfolio & Resume](https://opptunist.github.io/opptunist/) · [Hugging Face (`@emxea`)](https://huggingface.co/emxea) · [LinkedIn](https://www.linkedin.com/in/aswin-vincent-raj-a47630452/)

> *"The model weights aren't the bottleneck; unverified state and memory coupling are."*  
> Every benchmark below comes from executed hardware runs (local CPU, 4-core cloud containers, Kaggle T4, HF Pro Blackwell MIG) or enterprise production records—and I document failures and regressions right beside every win.

---

## How I Work

1. **Decouple Reasoning from Memory:** Keep weights tiny (`0.6B–1.7B` or 4-bit) and store facts, adapters, and user memory in fast, inspectable `SQLite FTS5` / sparse SVD tables—no vector-DB infrastructure required.
2. **Falsify Before Claiming:** Keep held-out test splits strictly excluded, measure zero-retrieval baselines first, reject adversarial decoys, and log negative ablations honestly (`v5` reranker drop, `M=64` wrapper overhead).
3. **Fail Closed with Receipts:** Replace brittle substring matching and blind tool calls with structural slot-binding gates (`aii_verifier`) and SHA-256 audit chains.
4. **Ship Under Real Constraints:** Target `4 GB` cloud CPUs (`$0` API cost) and measurable enterprise throughput (`4.0 → 0.5 FTE`).

---

## Open-Source Engineering Stack

### 1. [`aii-zero-quota-agent`](https://github.com/opptunist/aii-zero-quota-agent) — 645k SQLite FTS5 + `0.6B–1.7B` SLM + `0`-Quota CPU Agent *(Latest · Dec 2026)*
- **2×–5× Accuracy Without Weight Retraining:** Compiled **`645,143` facts** (`HotpotQA`, `SQuAD v2`, `SciQ`, `ARC`, `MMLU`, test splits kept blind) into a **`296.74 MB` `.sqlite.gz`** pack ([HF Dataset](https://huggingface.co/datasets/emxea/aii-frontier-fts5-knowledge), `62.55 ms` warm laptop lookup), lifting `Qwen3-1.7B` on `n=50` held-out suites: **`HotpotQA 8% → 34%`**, **`SQuAD v2 ans 8% → 40%` (`44% +gate`)**, **`SciQ 30% → 58%`**, **`ARC 66% → 72%`**, **`MMLU 34% → 42%`**.
- **Selective Routing (`TARG` + `CRAG`):** Skips unnecessary RAG calls safely via abstention detection, cutting mean prompt tokens **`24.9%–59.6%`** (`0.0%` EM loss on `SciQ`/`MMLU`).
- **Live Cloud CPU Deployment:** Running live inside a `4`-core AMD EPYC, `3,918 MiB` RAM cloud container (`Qwen3-0.6B-Q4_K_M.gguf` via `llama.cpp`) at **`41.6–43.8 tok/s`** with **`~2.5 GiB` RAM free**, **`$0` API quota**, writable `brain.db` persistent user memory, and a **7-tool Stdio MCP server** (`6/6` tests passing).

### 2. [`aii-verifier`](https://github.com/opptunist/aii-verifier) — Deterministic RAG Gate, Pre-Execution Tool Gate & SHA-256 Receipts
- Stops naive substring containment traps (**`100.0%`** decoy false-accepts) via distance-weighted structural slot binding: **`84.8%` decoy rejection**, **`76.2%` certified precision (`16/21`)** on `benchmark.py`, lifted Kaggle CPU QA **`51.7% → 81.2%`**, and hit **`100.0%` (`20/20`)** on real multi-numeral notes (`43/43` service integration tests passing alongside pre-execution `tool_gate.py`).

### 3. [`aii-w4-swap`](https://github.com/opptunist/aii-w4-swap) — 4-Bit Hadamard-SVDQuant + SQLite LoRA Hot-Swap
- Packs DiT linear layers into signed 4-bit nibbles in `H_64` Hadamard coordinates + rank-`r` SVD factors (**`3.54×–3.61×` shrink**, `19.74–19.76 dB` SNR).
- Triton `float8_e4m3fn` scratchpad into `torch._scaled_mm` achieves **`1.09×–1.13×` BF16 throughput** at `M=4096` on Blackwell MIG (honest `M=64` limit `0.48×` and T4 fallback `0.57×–0.77×` documented).
- Stores **`1,000` LoRAs in `160.0 KB` SQLite** (`convert_loras_to_sqlite.py`) and hot-swaps **`240` layers in `23.27 ms`** (Blackwell) / **`66.43 ms`** (T4).

### 4. [`aii-local-search`](https://github.com/opptunist/aii-local-search) & [`aii-fts5-memory`](https://github.com/opptunist/aii-fts5-memory) — Local Search, SSRF Extraction & Zero-Daemon Recall
- `aii-local-search`: Zero-paid-API FastAPI multi-engine search (`ddgs`, Bing unwrap, SSRF-hardened Trafilatura extractor, SQLite TTL cache, Wikipedia/Wikidata/GDELT ingest).
- `aii-fts5-memory`: Zero-dependency `SQLite FTS5` Markdown recall CLI (`file:line` citations, no background daemon).

### 5. Private Core Systems (`Aii-go` · `Tenantry` · `AiiNative`)
- **`Aii-go`:** `20.8 MB` single-binary Go `1.26` backend (`3` direct deps, `81+` routes, `modernc.org/sqlite`).
- **`Tenantry`:** Multi-tenant Next.js + PostgreSQL SaaS enforcing isolation via forced Row-Level Security (`6/6` DB checks, `12/12` tests).
- **`AiiNative`:** `91.52 MiB` signed Kotlin Multiplatform APK compiled on Kaggle CPU (`AES-256-GCM` + bundled SQLite).

---

## Enterprise Track Record

- **Senior Officer — CMA CGM Global Business Services (CEVA Logistics Division)** *(Dec 2021 – Present)*
  - **CMA CGM Eureka — Idea of the Year (Nov 2026):** Shipped end-to-end payroll and USA operational billing automation, cutting manual workload from **`4.0 FTE` to `0.5 FTE` (`87.5%` reduction)**.
  - **GEM Award — Performer of the Month (2023)** · ABBYY Vantage IDP, Automation Anywhere, Power Automate, Power BI, Python, VBA.
