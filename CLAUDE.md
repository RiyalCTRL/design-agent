# CLAUDE.md — Workspace Guidance for Claude

> This file did not previously exist in the repository; it was created during
> tool provisioning. No prior `CLAUDE.md` instructions were present to preserve.
> Add future project-wide guidance here without deleting existing sections.

---

## Bundled OSINT / Computer-Vision Tools

Three third-party tools have been installed into **isolated per-tool virtual
environments** so they can be used by future tasks without polluting the system
Python or each other's dependency sets. **When a future task needs any of the
capabilities below, automatically use the corresponding installed environment
instead of re-installing or calling the system Python.**

### Readiness status (are they ready to use?)

| Tool | Import/init | Model weights | Runs inference? |
|------|-------------|---------------|-----------------|
| **Instaloader** | ✅ | none required | ✅ **Ready** (public data; login use needs your credentials) |
| **InsightFace** | ✅ | `buffalo_l` downloaded & verified | ✅ **Ready** (full pipeline runs on CPU) |
| **M3Inference** | ✅ | ⚠️ not fetched in this container | ⏳ **Import-ready**; needs weights (see note) |

- Verify anytime: `bash scripts/smoke_test.sh` (imports) or
  `bash scripts/smoke_test.sh --full` (real inference where models are present).
- Fetch model files: `bash scripts/fetch_models.sh`.
- **M3Inference weights** (`~/m3/models/*.mdl`) are hosted only on
  `nlp.stanford.edu` / `blablablab.si.umich.edu`, which the cloud container's
  egress policy blocks. On your Mac they auto-download on first
  `M3Inference(...)` call, or run `scripts/fetch_models.sh`. Nothing else is
  needed to make it ready there.

### Repository locations

The upstream repositories are cloned (shallow) under `github-repos/` at the
workspace root and are **git-ignored** (they carry their own `.git`):

| Tool | Local repo path | Upstream remote | Pinned commit |
|------|-----------------|-----------------|---------------|
| Instaloader | `github-repos/instaloader` | `https://github.com/instaloader/instaloader.git` | v4.15.3 |
| M3Inference | `github-repos/m3inference` | `https://github.com/euagendas/m3inference.git` | HEAD (`import torch` fix) |
| InsightFace | `github-repos/insightface` | `https://github.com/deepinsight/insightface.git` | HEAD |

> If a clone is missing (e.g. a fresh container), recreate everything with
> `bash scripts/setup_tools.sh`. To point at pre-existing clones on another
> machine, set `GITHUB_REPOS_DIR=/path/to/your/github-repos` before running it.

### What each tool is for

- **Instaloader** — command-line + Python library to download **public**
  Instagram posts, metadata, and captions. Research/archival use only.
- **M3Inference** — PyTorch model that infers demographic attributes
  (age bucket, gender, individual-vs-organization) from social-media profile
  data (name, screen name, bio, profile image).
- **InsightFace** — 2D/3D face **detection, alignment, and recognition** using
  ONNX Runtime as the inference backend.

### Environments and activation commands

Virtual environments live under `.venvs/` (git-ignored) at the workspace root.

| Tool | Environment | Python | Activate |
|------|-------------|--------|----------|
| Instaloader | `.venvs/instaloader` | 3.12 | `source .venvs/instaloader/bin/activate` |
| M3Inference | `.venvs/m3inference` | 3.9  | `source .venvs/m3inference/bin/activate` |
| InsightFace | `.venvs/insightface` | 3.11 | `source .venvs/insightface/bin/activate` |

You can also call an env's interpreter directly without activating, e.g.
`.venvs/instaloader/bin/instaloader --version` or
`.venvs/insightface/bin/python your_script.py`.

Installed key versions (verified): instaloader 4.15.3 · insightface 1.0.1 +
onnxruntime 1.28.0 · m3inference 1.1.5 (local source) + torch 2.2.2 (CPU) +
pycld2 0.42.

### Official install methods used

- Instaloader: `pip install instaloader` (only needs `requests`).
- InsightFace: `pip install insightface onnxruntime` (CPU runtime; the heavy
  `[gui]` PySide6 extra is intentionally omitted for headless use).
- M3Inference: torch/torchvision + `pycld2` + `numpy<2`, then the package
  itself installed **editable from the local repo** (`pip install -e
  github-repos/m3inference --no-deps`) — see compatibility note below.

Reproduce all of the above with `bash scripts/setup_tools.sh`.

### Compatibility limitations & notes

- **M3Inference PyPI release is broken on modern Python.** The published
  `m3inference==1.1.5` wheel's `full_model.py` references `torch` without
  importing it, raising `NameError` at import. The **repo HEAD** fixes this, so
  the package is installed from local source, not from PyPI. Do not
  `pip install m3inference` from PyPI into this env.
- **Python 3.9 is pinned for M3Inference** — the safest version for its older
  stack (`pycld2`, older torch). It is provided by a `uv`-managed standalone
  interpreter; the OS Python is never modified.
- **torch is CPU-only, version 2.2.2.** The official CPU wheel index
  (`download.pytorch.org`) is blocked by egress policy in the cloud container,
  so torch was installed from PyPI. On macOS, PyPI already serves a CPU/MPS
  build, so `scripts/setup_tools.sh` works there too. `numpy` is pinned `<2`
  because torch 2.2.2 predates NumPy 2.0.
- **InsightFace `buffalo_l` is downloaded and verified** (in
  `~/.insightface/models/buffalo_l/`, ~326 MB: detection, recognition,
  genderage, 2D & 3D landmark models). The full pipeline was confirmed to load
  and run inference on CPU. Other model packs (e.g. `antelopev2`) download on
  demand from GitHub Releases when first requested.
- **Environment verified on Linux (x86_64).** This workspace was provisioned in
  a Linux cloud container. On the target Mac, re-run `scripts/setup_tools.sh`;
  the recipe is macOS-compatible, but InsightFace/onnxruntime wheels and the
  torch build will be the macOS variants.

### Safe-usage constraints (respect in all tasks)

During setup and testing we did **not**, and future casual tasks should not
without explicit user intent: access Instagram, request or store credentials,
harvest followers, download personal data, or analyze real images. Smoke tests
are import/initialization only (`scripts/smoke_test.sh`).

### Integration-script rule

Any glue/integration code (setup, smoke tests, wrappers) must live **outside**
the upstream repositories — put it under `scripts/` (as
`scripts/setup_tools.sh` and `scripts/smoke_test.sh` do). Never edit files
inside `github-repos/**`; the one intentional exception is M3Inference being
installed *editable* from its own unmodified source.

### Helper scripts (all live in `scripts/`, outside the upstream repos)

- `scripts/setup_tools.sh` — clone repos + build the three venvs (idempotent).
- `scripts/fetch_models.sh` — download InsightFace `buffalo_l` and M3Inference
  weights so the tools can run inference, not just import.
- `scripts/smoke_test.sh [--full]` — safe import checks, plus real inference on
  synthetic/fake inputs with `--full` when models are present.
