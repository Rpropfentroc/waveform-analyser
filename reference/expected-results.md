# Expected results from the v0.1 prototype

These values come from automated checks run against the prototype's own simulator
(headless Chrome, 27 Nov 2026). They show the code does what it intends. They are
not clinical validation. Use them as the targets when phase 1 turns them into Vitest tests.

Unless stated: HR 80, RR 12 (controlled ventilation), target MAP 80, SV 70, noise 0.4 mmHg,
adequate damping, 60 s simulated, analysis on the last 32 s.

| Check | Input | Result |
| --- | --- | --- |
| PPV | Simulator PPV 5 / 10 / 15 / 25% | 5.9 / 10.8 / 16.1 / 26.2% |
| MAP | Target 55 / 80 / 105 mmHg | 54 / 79 / 104 mmHg |
| Heart rate | 50 / 80 / 130 | within 1/min |
| Respiratory rate (estimated from PP series) | RR 8 / 12 / 20 / 28 | 8.0 / 12.0 / 20.0 / 27.9 |
| Beats-per-breath gate | HR 80, RR 28 | "Too few beats per breath" |
| AF | rhythm = AF | irregular = true; "Irregular rhythm: PPV not valid" |
| Artefact | blood-sample artefact at 40 s | affected beats rejected; PPV 12.9% (clean ~13%) |
| Flush test | fn/zeta 25/0.6, 10/0.12, 6/1.1 | 24.9/0.50, 10.1/0.11, classified over-damped |
| Damping effect on SBP | adequate / under / over | 102 / 110 / 99 mmHg, MAP unchanged |
| Pleth, raw signal | PI 3% | PI 2.8%, RR 12, HR 80 |
| Pleth, monitor auto-gain | PPV 14% | apparent amplitude variation ~6% (vs ~14% raw) |
| CVP flags (HR 55-85) | normal, TR, cannon, steep y, tamponade, no a, AF | each flagged correctly |
| CVP flags (HR > 95) | any | suppressed |
| Camera loopback, live sweep | emulator filmed at ~107 columns/s | MAP 79.6, HR 80, PPV 12.8% |
| Photo snapshot | picture of emulated monitor, vent RR entered | PPV 11.6-13.1% per single-breath snapshot |

Known limitation: spontaneous breathing is not reliably detected from the waveform;
PPV validity relies on the clinician's ventilation checkbox.
