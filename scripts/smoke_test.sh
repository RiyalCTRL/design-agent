#!/usr/bin/env bash
# =============================================================================
# smoke_test.sh — safe, offline sanity checks for the three tool venvs.
#
# SAFETY: these tests never contact Instagram, never request credentials,
# never harvest followers or personal data, never download large model packs,
# and never analyze real images. They only confirm that each library and its
# runtime import and initialize.
# =============================================================================
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
VENV_DIR="$REPO_ROOT/.venvs"
PASS=0; FAIL=0
ok()   { printf '\033[1;32m  PASS\033[0m %s\n' "$*"; PASS=$((PASS+1)); }
bad()  { printf '\033[1;31m  FAIL\033[0m %s\n' "$*"; FAIL=$((FAIL+1)); }
head() { printf '\n\033[1;36m== %s ==\033[0m\n' "$*"; }

# --- instaloader: module + CLI ----------------------------------------------
head "instaloader"
if "$VENV_DIR/instaloader/bin/python" -c "import instaloader; instaloader.Instaloader()" 2>/dev/null; then
  ok "module imports and Instaloader() constructs"
else bad "module import"; fi
if "$VENV_DIR/instaloader/bin/instaloader" --version >/dev/null 2>&1; then
  ok "CLI responds to --version ($("$VENV_DIR/instaloader/bin/instaloader" --version))"
else bad "CLI --version"; fi

# --- insightface: import + ONNX Runtime backend initializes -----------------
head "insightface"
if "$VENV_DIR/insightface/bin/python" - <<'PY' 2>/dev/null
import numpy as np, insightface, onnx, onnxruntime as ort
from insightface.app import FaceAnalysis
from insightface import model_zoo
from onnx import helper, TensorProto
g = helper.make_graph([helper.make_node("Identity", ["X"], ["Y"])], "s",
    [helper.make_tensor_value_info("X", TensorProto.FLOAT, [1,3])],
    [helper.make_tensor_value_info("Y", TensorProto.FLOAT, [1,3])])
m = helper.make_model(g, opset_imports=[helper.make_opsetid("", 13)]); m.ir_version = 9
s = ort.InferenceSession(m.SerializeToString(), providers=["CPUExecutionProvider"])
assert s.run(None, {"X": np.array([[1,2,3]], dtype=np.float32)})[0].shape == (1,3)
PY
then ok "import + onnxruntime session runs (no model packs downloaded)"
else bad "import / onnxruntime init"; fi

# --- m3inference: import chain ----------------------------------------------
head "m3inference"
if "$VENV_DIR/m3inference/bin/python" -c \
   "import torch, pycld2, m3inference; from m3inference import M3Inference, M3Twitter" 2>/dev/null; then
  ok "imports torch + pycld2 + m3inference (no model weights downloaded)"
else bad "import chain"; fi

echo
printf '\033[1mSmoke test summary: %d passed, %d failed\033[0m\n' "$PASS" "$FAIL"
[ "$FAIL" -eq 0 ]
