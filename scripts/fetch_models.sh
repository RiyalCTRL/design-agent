#!/usr/bin/env bash
# =============================================================================
# fetch_models.sh — pre-download the pretrained model files so the tools are
# ready to run inference (not just import). Kept separate from setup_tools.sh
# because these are large downloads.
#
#   * InsightFace buffalo_l  (~275 MB) from GitHub Releases -> ~/.insightface/models/buffalo_l/
#   * M3Inference weights    (~1 GB)   from Stanford/UMich  -> ~/m3/models/
#
# NOTE: The M3Inference weights are hosted only on nlp.stanford.edu and
# blablablab.si.umich.edu. Some restricted networks (e.g. the cloud container
# this repo was provisioned in) block those hosts; run this on a network that
# can reach them (a normal Mac/laptop can).
# =============================================================================
set -euo pipefail

IF_DIR="$HOME/.insightface/models/buffalo_l"
IF_URL="https://github.com/deepinsight/insightface/releases/download/v0.7/buffalo_l.zip"
M3_DIR="$HOME/m3/models"
declare -A M3_MD5=([full_model]="7dd11b9d89d7fd209e3baa0058baa4a1" [text_model]="c9a9fbd953b3ad5d84e792c3c50392ad")
M3_MIRRORS=("https://nlp.stanford.edu/~zijwang/m3inference" "https://blablablab.si.umich.edu/projects/m3/models")

log() { printf '\n\033[1;36m==> %s\033[0m\n' "$*"; }

# --- InsightFace buffalo_l ----------------------------------------------------
if [ -f "$IF_DIR/det_10g.onnx" ]; then
  log "InsightFace buffalo_l already present at $IF_DIR"
else
  log "Downloading InsightFace buffalo_l"
  mkdir -p "$IF_DIR"; tmp="$(mktemp -d)"
  curl -sSL -m 600 -o "$tmp/buffalo_l.zip" "$IF_URL"
  unzip -oq "$tmp/buffalo_l.zip" -d "$IF_DIR"
  # zips sometimes nest a buffalo_l/ dir — flatten if so
  if [ -d "$IF_DIR/buffalo_l" ]; then mv "$IF_DIR"/buffalo_l/* "$IF_DIR"/ && rmdir "$IF_DIR/buffalo_l"; fi
  rm -rf "$tmp"
  echo "  installed: $(ls "$IF_DIR" | tr '\n' ' ')"
fi

# --- M3Inference weights ------------------------------------------------------
mkdir -p "$M3_DIR"
md5_of() { if command -v md5sum >/dev/null 2>&1; then md5sum "$1" | awk '{print $1}'; else md5 -q "$1"; fi; }

for m in text_model full_model; do
  dest="$M3_DIR/$m.mdl"
  if [ -f "$dest" ] && [ "$(md5_of "$dest")" = "${M3_MD5[$m]}" ]; then
    log "M3Inference $m already present and verified"
    continue
  fi
  log "Downloading M3Inference $m"
  ok=0
  for base in "${M3_MIRRORS[@]}"; do
    if curl -fsSL -m 900 -o "$dest.part" "$base/$m.mdl"; then
      if [ "$(md5_of "$dest.part")" = "${M3_MD5[$m]}" ]; then
        mv "$dest.part" "$dest"; ok=1; echo "  ok from $base"; break
      else echo "  md5 mismatch from $base"; rm -f "$dest.part"; fi
    else echo "  mirror unreachable: $base"; rm -f "$dest.part"; fi
  done
  [ "$ok" = 1 ] || { echo "  ERROR: could not fetch $m from any mirror (host blocked?)"; }
done

log "Model fetch complete. Verify readiness with: bash scripts/smoke_test.sh --full"
