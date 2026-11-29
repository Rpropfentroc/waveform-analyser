# Waveform analyser — project rules

Goal: on-device analysis of arterial, CVP and pleth waveforms captured by phone camera,
photo, file import, or simulator. Teaching use only for now: never used on live patients.
First target monitor for camera capture: GE CARESCAPE.

## Current state
- `index.html` is the working v0.1 prototype: one self-contained file, no dependencies.
  Vite serves and builds it; GitHub Actions deploys `dist/` to GitHub Pages on every push to `main`.
- `reference/prototype.html` is a frozen copy of v0.1. Treat it as the specification.
- `reference/expected-results.md` lists the values v0.1 achieves on its simulator.

## Next phase (phase 1)
Split `index.html` into modules (TypeScript) without changing behaviour:
src/acquisition (simulator, file import, camera), src/dsp (filters, beats, SQI),
src/physiology (PPV/SPV, flush, CVP, pleth, forecast), src/ui (canvas rendering).
Add Vitest tests that reproduce reference/expected-results.md before and after each move.

## Non-negotiables
- All processing on device. No network calls with any recorded data. No images stored by default.
- Every displayed number carries a signal-quality index and a validity status.
- Every DSP or physiology function has a unit test against synthetic ground truth.
- No treatment recommendations in UI text. Keep the "Teaching use only" label visible.

## Conventions
- Explain what you plan to change before editing more than one function, and wait for approval.
- Float64Array for signals. Pass the sample rate explicitly. Internal rate is 250 Hz.
- Zero-phase filtering only. Document cut-offs next to the code.
- Run `npm test` and `npm run build` before every commit. Commit in small steps.
