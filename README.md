# Hi, I'm Aswin V (`@opptunist`)

**AI Systems Engineer & Enterprise Automation Lead** · Chennai, India  
`theopp.tunist@gmail.com` · [Interactive Portfolio & Resume](https://opptunist.github.io/opptunist/) · [LinkedIn](https://www.linkedin.com/in/aswin-vincent-raj-a47630452/)

> *"The architecture is not the bottleneck; the last mile is."*  
> Every metric below comes from executed hardware benchmarks, GitHub Actions CI runs, or verified enterprise production records. Where an earlier experiment failed or revealed an eval artifact, the correction is reported alongside the win.

---

## Public Open-Source Repositories (CI Passing)

### 1. [`aii-w4-swap`](https://github.com/opptunist/aii-w4-swap) — 4-Bit Hadamard-SVDQuant + SQLite LoRA Hot-Swap
- Packs Diffusion Transformer linear weights into signed 4-bit nibbles in `H_64` Hadamard coordinates with rank-`r` SVD factors and pre-transposed hot-swappable LoRA slots.
- **FP8 Tensor Core Dispatch (Blackwell MIG `CC 12.0`):** Triton column-major `float8_e4m3fn` scratchpad into `torch._scaled_mm` achieves **`1.09×–1.13×` BF16 throughput** at `M=4096` (`3.54×–3.61×` weight compression, `19.74–19.76 dB` SNR); honest `M=64` limit (`0.48×`) and `sm_75` T4 fallback (`0.57×–0.77×`) documented. Includes reproducible Colab L4/T4 verification notebook (`notebooks/aii_w4_swap_l4_pro_verify.ipynb`).
- **Zero-Repack Hot-Swap:** Stores `1,000` LoRAs in a **`160.0 KB` SQLite DB** (`convert_loras_to_sqlite.py` supporting Diffusers/PEFT and Kohya `.safetensors`) and swaps **`240` layers in `23.27 ms`** (Blackwell) / **`66.43 ms`** (Tesla T4).

### 2. [`aii-verifier`](https://github.com/opptunist/aii-verifier) — Zero-Dependency RAG Sufficiency Gate, Receipts & Agent Harness
- Installable typed stdlib library (`pip install -e .`, `25` unit tests) + refusal audit (`audit.py`) + CI drift monitor (`monitor.py`) + benchmark floor (`76.2%` certified precision vs `45.5%` first-span baseline on `22` items).
- **Pipeline Sufficiency Gate (`sufficiency.py`):** **`100.0%` (`20/20`) certified precision** on `22` real multi-numeral notes vs `40.7%` for substring containment; raised an end-to-end Kaggle CPU QA pipeline (`29` items) from `51.7%` raw to **`81.2%` certified precision** at `55.2%` coverage.
- **Auditability & Governance (`receipts.py`, `harness.py`, `onboard.py`):** Append-only SHA-256 hash-chained JSONL receipts, event-sourced task board enforcing exit-`0` gates (`11/11` guarantees), and mechanical provenance enforcement.

### 3. [`aii-local-search`](https://github.com/opptunist/aii-local-search) — Zero-Paid-API Multi-Engine Search, SSRF-Safe Extractor & Knowledge Ingest
- FastAPI service combining `ddgs` + Bing HTML base64 unwrap under an `8s` timeout, `30 req/min` guard, SQLite TTL cache, SSRF IP-resolution validation for `trafilatura` extraction, and Wikipedia / Wikidata / GDELT / GLiNER-connective structured ingestion.

### 4. [`aii-fts5-memory`](https://github.com/opptunist/aii-fts5-memory) — Zero-Daemon SQLite FTS5 Markdown Recall CLI
- Zero-dependency stdlib indexer building an in-memory SQLite FTS5 (`porter unicode61` + BM25) index over Markdown docs for exact `file:line` citations with no background daemon or vector database server.

### 5. `Aii-go` & `Tenantry` *(Private Core Systems)*
- **`Aii-go`:** Single-binary Go `1.26` backend (`20.8 MB` standalone executable, `3` direct dependencies, `81+` `/api/` routes) backed by pure-Go `modernc.org/sqlite`.
- **`Tenantry`:** Multi-tenant Next.js + PostgreSQL B2B SaaS enforcing tenant isolation via forced Row-Level Security (`6/6` `verify-db.mjs` checks, `12/12` `vitest` tests).

---

## Enterprise Track Record

- **Senior Officer — CMA CGM Global Business Services (CEVA Logistics Division)** *(Dec 2021 – Present)*
  - **CMA CGM Eureka — Idea of the Year (Nov 2026):** Automated end-to-end CEVA payroll and USA operational billing workflows, reducing manual workload from **`4.0 FTE` to `0.5 FTE` (`87.5%` reduction)**.
  - **GEM Award — Performer of the Month (2023)** · ABBYY Vantage IDP, Automation Anywhere, Power Automate, Power BI, Python, and VBA.

---

## Live Portfolio & Resume

- **[Interactive Portfolio (`index.html`)](https://opptunist.github.io/opptunist/)**
- **[Print-Ready Resume (`resume.html`)](https://opptunist.github.io/opptunist/resume.html)**
