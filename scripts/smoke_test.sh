#!/usr/bin/env bash
# =============================================================================
# smoke_test.sh — safe sanity checks for the three tool venvs.
#
#   (default)  import/init checks only — fast, no models needed.
#   --full     ALSO run real inference on SYNTHETIC/FAKE inputs, but only for
#              tools whose model files are already present (see fetch_models.sh).
#
# SAFETY: never contacts Instagram, never requests credentials, never harvests
# followers or personal data, never analyzes real images or real people's
# profiles. Inference tests use random pixels / obviously-fake text only.
# =============================================================================
set -euo pipefail
FULL=0; [ "${1:-}" = "--full" ] && FULL=1
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
VENV_DIR="$REPO_ROOT/.venvs"
PASS=0; FAIL=0; SKIP=0
ok()   { printf '\033[1;32m  PASS\033[0m %s\n' "$*"; PASS=$((PASS+1)); }
bad()  { printf '\033[1;31m  FAIL\033[0m %s\n' "$*"; FAIL=$((FAIL+1)); }
skip() { printf '\033[1;33m  SKIP\033[0m %s\n' "$*"; SKIP=$((SKIP+1)); }
sect() { printf '\n\033[1;36m== %s ==\033[0m\n' "$*"; }

# --- instaloader -------------------------------------------------------------
sect "instaloader"
if "$VENV_DIR/instaloader/bin/python" -c "import instaloader; instaloader.Instaloader()" 2>/dev/null; then
  ok "module imports and Instaloader() constructs"
else bad "module import"; fi
if "$VENV_DIR/instaloader/bin/instaloader" --version >/dev/null 2>&1; then
  ok "CLI --version ($("$VENV_DIR/instaloader/bin/instaloader" --version))"
else bad "CLI --version"; fi

# --- insightface -------------------------------------------------------------
sect "insightface"
if "$VENV_DIR/insightface/bin/python" - <<'PY' 2>/dev/null
import numpy as np, onnxruntime as ort, onnx
from insightface.app import FaceAnalysis
from onnx import helper, TensorProto
g = helper.make_graph([helper.make_node("Identity", ["X"], ["Y"])], "s",
    [helper.make_tensor_value_info("X", TensorProto.FLOAT, [1,3])],
    [helper.make_tensor_value_info("Y", TensorProto.FLOAT, [1,3])])
m = helper.make_model(g, opset_imports=[helper.make_opsetid("", 13)]); m.ir_version = 9
s = ort.InferenceSession(m.SerializeToString(), providers=["CPUExecutionProvider"])
assert s.run(None, {"X": np.array([[1,2,3]], dtype=np.float32)})[0].shape == (1,3)
PY
then ok "import + onnxruntime backend runs"
else bad "import / onnxruntime init"; fi

if [ "$FULL" = 1 ]; then
  if [ -f "$HOME/.insightface/models/buffalo_l/det_10g.onnx" ]; then
    if "$VENV_DIR/insightface/bin/python" - <<'PY' 2>/dev/null
import numpy as np
from insightface.app import FaceAnalysis
app = FaceAnalysis(name='buffalo_l', providers=['CPUExecutionProvider'])
app.prepare(ctx_id=-1, det_size=(640,640))
assert set(app.models) >= {'detection','recognition','genderage'}
_ = app.get((np.random.default_rng(0).integers(0,255,(640,640,3))).astype(np.uint8))  # synthetic
PY
    then ok "FULL: buffalo_l pipeline loads + runs inference on synthetic image"
    else bad "FULL: buffalo_l pipeline"; fi
  else skip "FULL: buffalo_l models absent (run scripts/fetch_models.sh)"; fi
fi

# --- m3inference -------------------------------------------------------------
sect "m3inference"
if "$VENV_DIR/m3inference/bin/python" -c \
   "import torch, pycld2, m3inference; from m3inference import M3Inference, M3Twitter" 2>/dev/null; then
  ok "imports torch + pycld2 + m3inference"
else bad "import chain"; fi

if [ "$FULL" = 1 ]; then
  if [ -f "$HOME/m3/models/text_model.mdl" ]; then
    if "$VENV_DIR/m3inference/bin/python" - <<'PY' 2>/dev/null
from m3inference import M3Inference
m3 = M3Inference(use_full_model=False)          # text-only, no images/network
pred = m3.infer([{"id":"0","name":"Synthetic Test","screen_name":"synthetic_test",
                  "description":"an obviously fake test profile","lang":"en"}])
assert "0" in pred and "gender" in pred["0"]     # returns a prediction dict
PY
    then ok "FULL: text model runs a prediction on fake profile data"
    else bad "FULL: m3 text-model prediction"; fi
  else skip "FULL: m3 weights absent (blocked host in this env; run scripts/fetch_models.sh on a Mac)"; fi
fi

echo
printf '\033[1mSummary: %d passed, %d failed, %d skipped\033[0m\n' "$PASS" "$FAIL" "$SKIP"
[ "$FAIL" -eq 0 ]
