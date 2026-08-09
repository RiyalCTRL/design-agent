#!/usr/bin/env bash
# =============================================================================
# setup_tools.sh — provision isolated virtual environments for the three
# bundled OSINT / computer-vision tools used by this workspace:
#
#   * instaloader   — download public Instagram metadata (research use)
#   * m3inference   — infer age/gender/org from social profiles (PyTorch)
#   * insightface   — face detection / recognition (ONNX Runtime)
#
# Design goals:
#   - One dedicated venv per tool under .venvs/ (never touches system Python).
#   - Uses each project's officially recommended install method.
#   - Idempotent: safe to re-run; skips work that is already done.
#   - Cross-platform: works on macOS (the primary target) and Linux.
#   - Encodes the compatibility fixes discovered during first setup
#     (see CLAUDE.md "Compatibility notes").
#
# This is an INTEGRATION script and deliberately lives OUTSIDE the upstream
# repositories under github-repos/ so it never modifies upstream source.
#
# Usage:   bash scripts/setup_tools.sh            # set up everything
#          GITHUB_REPOS_DIR=/path bash scripts/setup_tools.sh   # use existing clones
# =============================================================================
set -euo pipefail

# --- locations ---------------------------------------------------------------
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
VENV_DIR="$REPO_ROOT/.venvs"
# Where the upstream repos live. Override to point at pre-existing clones.
GITHUB_REPOS_DIR="${GITHUB_REPOS_DIR:-$REPO_ROOT/github-repos}"

# Per-tool: repo slug, local dir name, and the safest compatible Python version.
declare -A REPO_SLUG=(
  [instaloader]="instaloader/instaloader"
  [m3inference]="euagendas/m3inference"
  [insightface]="deepinsight/insightface"
)
declare -A PY_VERSION=(
  [instaloader]="3.12"   # pure-Python, supports 3.9–3.14
  [insightface]="3.11"   # broadest wheel coverage for onnxruntime/opencv/onnx
  [m3inference]="3.9"    # safest for the older pycld2 / torch stack
)

mkdir -p "$VENV_DIR" "$GITHUB_REPOS_DIR"

# --- installer backend: prefer uv, fall back to venv+pip ---------------------
HAVE_UV=0
if command -v uv >/dev/null 2>&1; then HAVE_UV=1; fi
export UV_LINK_MODE="${UV_LINK_MODE:-copy}"

log() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

make_venv() {  # make_venv <name> <pyver>
  local name="$1" pyver="$2" target="$VENV_DIR/$1"
  if [ -x "$target/bin/python" ]; then log "[$name] venv exists — reusing"; return; fi
  log "[$name] creating venv (Python $pyver) at .venvs/$name"
  if [ "$HAVE_UV" = 1 ]; then
    uv venv --python "$pyver" "$target"
  else
    # Requires a matching pythonX.Y on PATH; adjust if not present.
    "python$pyver" -m venv "$target"
    "$target/bin/python" -m pip install --upgrade pip
  fi
}

pipi() {  # pipi <venv-name> <pip args...>
  local name="$1"; shift
  if [ "$HAVE_UV" = 1 ]; then
    uv pip install --python "$VENV_DIR/$name/bin/python" "$@"
  else
    "$VENV_DIR/$name/bin/python" -m pip install "$@"
  fi
}

clone_repo() {  # clone_repo <name>
  local name="$1" dir="$GITHUB_REPOS_DIR/$1"
  if [ -d "$dir/.git" ]; then log "[$name] repo present at $dir"; return; fi
  log "[$name] cloning ${REPO_SLUG[$name]}"
  git clone --depth 1 "https://github.com/${REPO_SLUG[$name]}.git" "$dir"
}

# =============================================================================
# instaloader — official method: `pip install instaloader`
# =============================================================================
setup_instaloader() {
  clone_repo instaloader
  make_venv instaloader "${PY_VERSION[instaloader]}"
  log "[instaloader] pip install instaloader"
  pipi instaloader instaloader
}

# =============================================================================
# insightface — official method: `pip install insightface` + CPU `onnxruntime`
# (The GUI extra pulls heavy PySide6 and is omitted for headless use.)
# =============================================================================
setup_insightface() {
  clone_repo insightface
  make_venv insightface "${PY_VERSION[insightface]}"
  log "[insightface] pip install insightface onnxruntime"
  pipi insightface insightface onnxruntime
}

# =============================================================================
# m3inference — the PyPI release (1.1.5) is broken on modern Python
# (full_model.py references torch without importing it). The repo HEAD fixes
# this, so we install FROM THE LOCAL REPO SOURCE (its "Manually Install"
# method) rather than from PyPI.
#
# torch: the official CPU wheel index (download.pytorch.org) may be blocked by
# egress policy; on macOS PyPI already serves a CPU/MPS build. We pin
# torch==2.2.2 / torchvision==0.17.2 and numpy<2 (torch 2.2.2 predates NumPy 2).
# =============================================================================
setup_m3inference() {
  clone_repo m3inference
  make_venv m3inference "${PY_VERSION[m3inference]}"
  log "[m3inference] installing torch (CPU) + deps, then editable local source"
  # Try the official CPU index first (leaner, no CUDA); fall back to PyPI.
  if ! pipi m3inference torch==2.2.2 torchvision==0.17.2 \
        --index-url https://download.pytorch.org/whl/cpu 2>/dev/null; then
    log "[m3inference] CPU index unavailable — using PyPI wheels"
    pipi m3inference torch==2.2.2 torchvision==0.17.2
  fi
  pipi m3inference "pycld2>=0.31" "numpy<2"
  # Install the package from the local repo (contains the torch-import fix).
  pipi m3inference -e "$GITHUB_REPOS_DIR/m3inference" --no-deps
}

setup_instaloader
setup_insightface
setup_m3inference

log "All environments ready. Run: bash scripts/smoke_test.sh"
