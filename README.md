# Hi, I'm Aswin V (`@opptunist`)

**AI Systems Engineer & Enterprise Automation Lead** · Chennai, India  
`theopp.tunist@gmail.com` · [Interactive Portfolio & Resume](https://opptunist.github.io/opptunist/) · [LinkedIn](https://www.linkedin.com/in/aswin-vincent-raj-a47630452/)

> *"The architecture is not the bottleneck; the last mile is."*  
> Every metric below comes from executed hardware benchmarks, passing test suites, or verified enterprise production records. Where an earlier benchmark failed or revealed an eval artifact, the correction is documented alongside the win.

---

## Featured Systems

### 1. [`aii-w4-swap`](https://github.com/opptunist/aii-w4-swap) — 4-Bit Hadamard-SVDQuant + SQLite LoRA Hot-Swap
- Packs Diffusion Transformer linear weights into signed 4-bit nibbles in `H_64` Hadamard coordinates with rank-`r` SVD factors and pre-transposed hot-swappable LoRA slots.
- **FP8 Tensor Core Dispatch (Blackwell MIG `CC 12.0`):** Triton column-major `float8_e4m3fn` scratchpad into `torch._scaled_mm` achieves **`1.09×–1.13×` BF16 throughput** at `M=4096` (`3.54×–3.61×` weight compression, `19.74–19.76 dB` SNR); honest `M=64` limit (`0.48×`) and `sm_75` T4 `associative_dequant` fallback (`0.57×–0.77×`) documented.
- **Zero-Repack Hot-Swap:** Stores `1,000` LoRAs in a **`160.0 KB` SQLite DB** (`convert_loras_to_sqlite.py` supporting Diffusers/PEFT and Kohya `.safetensors`) and swaps **`240` layers in `23.27 ms`** (Blackwell) / **`66.43 ms`** (Tesla T4).

### 2. [`aii-verifier`](https://github.com/opptunist/aii-verifier) — Deterministic Sufficiency Gate, Audit Receipts & Fail-Closed Harness
- Zero-dependency Python verification stack eliminating wrong-slot hallucinations and containment-echo illusions.
- **Sufficiency Gate (`sufficiency.py`):** **`100.0%` (`20/20`) certified precision** on `22` real multi-numeral notes vs `40.7%` for substring containment; raised an end-to-end Kaggle CPU QA pipeline (`29` items) from `51.7%` raw to **`81.2%` certified precision** at `55.2%` coverage.
- **Auditability & Governance (`receipts.py`, `harness.py`, `onboard.py`):** Append-only SHA-256 hash-chained JSONL receipts (`467` lines), event-sourced task board enforcing exit-`0` gates and write-scope conflict checks (`11/11` guarantees), and mechanical provenance enforcement.

### 3. `Aii-go` — Sovereign Go Backend & Local Runtime
- Single-binary Go `1.26` backend (`20.8 MB` standalone executable, `3` direct dependencies, `81+` `/api/` routes) backed by pure-Go `modernc.org/sqlite`, free-first BYOK routing across 5+ LLM providers, multi-model synthesis, and a FastAPI retrieval sidecar.

---

## Enterprise Track Record

- **Senior Officer — CMA CGM (CEVA Logistics Division)** *(Dec 2021 – Present)*
  - **CMA CGM Eureka — Idea of the Year (Nov 2026):** Automated end-to-end CEVA payroll and USA operational billing workflows, reducing manual workload from **`4.0 FTE` to `0.5 FTE` (`87.5%` reduction)**.
  - **GEM Award — Performer of the Month (2023)** · ABBYY Vantage IDP, Automation Anywhere, Power Automate, Power BI, Python, and VBA.

---

## Live Portfolio & Resume

- **[Interactive Portfolio (`index.html`)](https://opptunist.github.io/opptunist/)**
- **[Print-Ready Resume (`resume.html`)](https://opptunist.github.io/opptunist/resume.html)**
