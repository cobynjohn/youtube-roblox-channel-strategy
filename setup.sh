#!/usr/bin/env bash
# Installs everything the video toolkit needs (run from the repository root).
set -euo pipefail
cd "$(dirname "$0")"
npm install                                   # three.js for the web-rendered scenes
cp node_modules/three/build/three.module.js scene/
pip install kokoro-onnx soundfile scipy pillow numpy bpy   # narrator voice, audio, Blender 5.x as a Python module
mkdir -p tts
for f in kokoro-v1.0.onnx voices-v1.0.bin; do
  [ -f "tts/$f" ] || curl -sSL -o "tts/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"
done
echo "Setup done. Playwright + Chromium and ffmpeg must already be installed."
