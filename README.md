# M_HEALT

<!-- M-DISTRIBUTION:BEGIN -->
## M_STORE distribution

**Status checked on 2026-12-17:** Version **2.28.16** is present in the central catalog as experimental (ID `car_vitals`). Physical validation is pending.

[Current catalog](https://github.com/nunovelasco-creator/M_STORE/blob/main/catalog.json) · [Sync status](https://github.com/nunovelasco-creator/M_STORE/blob/main/status.json) · [Integration policy](https://github.com/nunovelasco-creator/M_STORE/blob/main/UPSTREAM_POLICY.md)

The live catalog takes precedence over this dated snapshot. Catalog inclusion does not establish physical MGU validation.
<!-- M-DISTRIBUTION:END -->

<!-- M-DOCS:BEGIN -->
## Current status

> Automatically generated from source, releases and catalog. This does not imply physical MGU validation. The descriptive sections below preserve project history.

- **Latest change on main:** [58cfdf26](https://github.com/nunovelasco-creator/M_Healt/commit/58cfdf2613e23fead780b05f90f0937529db3ffe) — 2026-12-17
- **Code and history:** [Commits](https://github.com/nunovelasco-creator/M_Healt/commits/main) · [Releases](https://github.com/nunovelasco-creator/M_Healt/releases) · [Tests / Actions](https://github.com/nunovelasco-creator/M_Healt/actions)
- **Recorded upstream baseline:** [24afb646](https://github.com/cauliflowermossgrape/idrive7-apps/commit/24afb6465027f4b4cb342251ae7ae306c8643086)

### Source versions

| Component | Version | Source |
|---|---|---|
| M&#95;HEALT | 2.28.21 | [Manifest](https://github.com/nunovelasco-creator/M_Healt/blob/main/apps/car_vitals/app.json) |

### Recent releases

- [v2.28.21](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.21) — 2026-12-17
- [v2.28.20](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.20) — 2026-12-17
- [v2.28.19](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.19) — 2026-12-17
- [v2.28.18](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.18) — 2026-12-17
- [v2.28.17](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.17) — 2026-12-17
- [Installation catalog](https://github.com/nunovelasco-creator/M_Healt/releases/tag/catalog)
- [See versions actually available in M_STORE](https://github.com/nunovelasco-creator/M_STORE#current-status)

### Recent changes

- [58cfdf26](https://github.com/nunovelasco-creator/M_Healt/commit/58cfdf2613e23fead780b05f90f0937529db3ffe) · 2026-12-17 — Candidate 2.28.21: replace pixelated G31 with full-colour high-resolution Touring artwork and cached native raster
- [ac17ae56](https://github.com/nunovelasco-creator/M_Healt/commit/ac17ae5695b1e057c5d0e5c0cba8bf944052e714) · 2026-12-17 — docs: mirror original application documentation
- [85a25ff6](https://github.com/nunovelasco-creator/M_Healt/commit/85a25ff6858794bcd6279cdf1a5b120f2c0b26b0) · 2026-12-17 — Qualify replacement G31 layer and assert all live pressure glyphs remain unobstructed
- [a9d60814](https://github.com/nunovelasco-creator/M_Healt/commit/a9d60814dd735364d0726fb89b43862289f851eb) · 2026-12-17 — Fix G31 image rendering for native Recorder layers and retain software preview support
- [b2f6fbaa](https://github.com/nunovelasco-creator/M_Healt/commit/b2f6fbaa47f23af0d1edd91dba5aebd8a9d611d0) · 2026-12-17 — Candidate 2.28.20: integrate approved G31 artwork into both Tyres cards without changing live readings
- [5dad67df](https://github.com/nunovelasco-creator/M_Healt/commit/5dad67dfe94126014dc0fac80db4a8349bf64566) · 2026-12-17 — Apply approved premium launcher icon &#40;2.28.19&#41;
- [910608f2](https://github.com/nunovelasco-creator/M_Healt/commit/910608f2e87321091b120faee6d368fe6e2eb510) · 2026-12-17 — Remove launcher backplate and glow from M&#95;Healt 2.28.18
- [de09a549](https://github.com/nunovelasco-creator/M_Healt/commit/de09a5497fb2113401813060070b86c9e4030f33) · 2026-12-17 — Qualify foreground-only launcher artwork without changing application logic

<!-- M-DOCS:END -->

<!-- M-UPSTREAM-DOCS:BEGIN -->
## M_HEALT — adaptation of the original project

**Upstream:** [cauliflowermossgrape/idrive7-apps](https://github.com/cauliflowermossgrape/idrive7-apps) · [accepted baseline 24afb6465027](https://github.com/cauliflowermossgrape/idrive7-apps/commit/24afb6465027f4b4cb342251ae7ae306c8643086)

**M-specific changes:** Custom name and icon. Original layout, diagnostic logic and functions preserved.

**Installing the M edition:** [M_STORE](https://github.com/nunovelasco-creator/M_STORE#current-status). Do not install the original edition with the same ID at the same time.

### Original description and screenshots

> Original screenshots and instructions describe the upstream project; they do not establish identical M layouts or physical validation.

- **M Vitals** — A sport cluster: rpm, boost (pressures in bar, psi or kPa), speed with the gear (D / S / M + number), power from the iDrive sport display (its % × your car's max power, so stock or tuned engines both read right; kW, hp or PS) and torque (Nm, lb-ft or kgm; in kgm the bar ends at the *Torque gauge max (kgm only)* setting, 100 kgm by default, e.g. 40 for a G20 320i like its factory sport display), coolant and oil temperature, g-forces and more, over several pages, with peak values.  A Fuel & ignition page shows intake air temperature (IAT), high-pressure fuel (HPFP / rail) and low-pressure fuel (LPFP) pressure, ignition timing, boost target against actual boost and requested against actual air charge (with a 5-minute trace of both, BMW DME DIDs 4AB0 / 580B / 480C / 5813 with OBD PID 0x70 as the fallback) and the misfire counter of every cylinder (this driving cycle, OBD service 06; on a V8 with two engine units bank 2's from the second unit), read from the DME over UDS / OBD (standard OBD data IDs, adjustable in `app.json` config.dme), plus how much warmer the intake air is than outside; the Thermals page adds the gearbox temperature from the gearbox unit (EGS, config.dme.egs). Each of these has an Auto / Show / Hide setting, and the tiles share the screen: whatever the car doesn't answer is left out. Tyre pressures (against the car's target) and temperatures are shown large on the Chassis page; its xDrive card can be set to Auto (shown once the car reports all-wheel drive), Show or Hide for rear-wheel-drive cars. When the car's own torque split signal sends nothing, the card reads the torque going to the front axle from the transfer case unit (LMV, UDS `22 DB32`, `app.json` config.xdrive) and estimates the split from engine torque and the gear; the card says where its number comes from. Boost, gearbox oil temperature, the tyre card and tyre temperatures have the same Auto / Show / Hide setting: Auto shows them once the car has sent real data, and a hidden item gives its space to the others. Values outside a plausible range (a tyre at 255 °C) and fields that never change (gearbox oil stuck at 0 °C) count as no data; the raw values the car sends for these go to the log (`raw tyre temperature`, `raw gearbox oil`, `raw FES boost`), to calibrate `app.json` config.scaling. Boost comes from the sport display, or, when that sends nothing usable, from the DME over OBD (charge / manifold pressure minus outside air pressure, candidates in config.dme.boost); the setting Boost from picks one by hand. On a V8 with two engine units, bank 2's boost from the second unit sits beside bank 1's, in the warning colour when the two banks are more than 0.2 bar apart. Dials run from blue to red as they near the redline / boost limit. The rpm bar ends at 6000 for a diesel and 8000 for a petrol, from the *Engine* setting (Auto / Diesel / Petrol, as in Redline); the redline on Auto is 5000 / 7000, on a V8 with two engine units 6500 for an N63 and 7200 for an M car's S63 / S68 (the engine unit's VIN maker code says which: WBS is BMW M GmbH; a US-built X5 / X6, 5YM, keeps 7000; only that code is kept). Redline (4000-9000) and *Rev scale up to* (5000-10000) can be set by hand, as in Redline.

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/media/m_vitals.gif)

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/media/m_vitals_chassis.gif)

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/screens/m_vitals_fuel.png)

[Full original documentation and instructions](docs/upstream/README.md) · [Original license](docs/upstream/LICENSE.original)
[Latest original documentation — not necessarily integrated](docs/upstream/LATEST-ORIGINAL.md)

<!-- M-UPSTREAM-DOCS:END -->

Independent BMW MGU adaptation of [M Vitals](https://github.com/cauliflowermossgrape/idrive7-apps/tree/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80/apps/car_vitals). Original layout and logic retained; local changes are limited to name and icon. Original ID `car_vitals` — do not install alongside M Vitals.

![M_HEALT](apps/car_vitals/icon.png)

Historical upstream baseline: [2.28.8 / f4390c44b0ef](https://github.com/cauliflowermossgrape/idrive7-apps/commit/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80). See current source and distribution versions above; physical validation is pending.

[M_STORE](https://github.com/nunovelasco-creator/M_STORE) · [Integration policy](https://github.com/nunovelasco-creator/M_STORE/blob/main/UPSTREAM_POLICY.md) · [Original documentation](https://github.com/cauliflowermossgrape/idrive7-apps/blob/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80/README.md)

MIT license and original credits retained.
