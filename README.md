# M_HEALT

<!-- M-DOCS:BEGIN -->
## Estado atual / Current status

> Secção gerada automaticamente a partir do código, releases e catálogo. Não implica validação física no MGU. As secções descritivas abaixo mantêm o histórico do projeto.

- **Última alteração na main:** [0f391af0](https://github.com/nunovelasco-creator/M_Healt/commit/0f391af0f3ed6cb5efb99ef2ab410480df67f4e3) — 2026-12-16
- **Código e histórico:** [Commits](https://github.com/nunovelasco-creator/M_Healt/commits/main) · [Releases](https://github.com/nunovelasco-creator/M_Healt/releases) · [Testes / Actions](https://github.com/nunovelasco-creator/M_Healt/actions)
- **Base upstream registada:** [24afb646](https://github.com/cauliflowermossgrape/idrive7-apps/commit/24afb6465027f4b4cb342251ae7ae306c8643086)

### Versões no código / Source versions

| Componente | Versão | Fonte |
|---|---|---|
| M&#95;HEALT | 2.28.16 | [Manifesto](https://github.com/nunovelasco-creator/M_Healt/blob/main/apps/car_vitals/app.json) |

### Publicações recentes / Recent releases

- [v2.28.16](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.16) — 2026-12-16
- [v2.28.10](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.10) — 2026-12-16
- [v2.28.9](https://github.com/nunovelasco-creator/M_Healt/releases/tag/v2.28.9) — 2026-12-16
- [Catálogo de instalação](https://github.com/nunovelasco-creator/M_Healt/releases/tag/catalog)
- [Consultar versões efetivamente disponíveis na M_STORE](https://github.com/nunovelasco-creator/M_STORE#estado-atual--current-status)

### Histórico recente / Recent changes

- [0f391af0](https://github.com/nunovelasco-creator/M_Healt/commit/0f391af0f3ed6cb5efb99ef2ab410480df67f4e3) · 2026-12-16 — docs: mirror original application documentation
- [fad2961e](https://github.com/nunovelasco-creator/M_Healt/commit/fad2961ea490779a57e05dc23de86cb0824f0000) · 2026-12-16 — Integrate qualified M&#95;HEALT 2.28.16 upstream TPMS
- [32de6748](https://github.com/nunovelasco-creator/M_Healt/commit/32de67489af0cb5bd6f501e4c716aa8a20145f8e) · 2026-12-16 — docs: mirror original application documentation
- [e519596f](https://github.com/nunovelasco-creator/M_Healt/commit/e519596f2cb561032d9d4e699f05fdf80b378002) · 2026-12-16 — Use a larger, clearer M&#95;HEALT launcher icon
- [f3def300](https://github.com/nunovelasco-creator/M_Healt/commit/f3def3001a51ea7bd2c74a69e12b2935b030347d) · 2026-12-16 — Validate original JS plus translation credits and tolerate docs-only commits
- [ae534418](https://github.com/nunovelasco-creator/M_Healt/commit/ae534418cd244652d3c068678026d8573b09ccfc) · 2026-12-16 — Configure 12-hour guarded upstream qualification and Store publication
- [a9aceea8](https://github.com/nunovelasco-creator/M_Healt/commit/a9aceea884cb155a93cd58c5abbdd853421dd549) · 2026-12-16 — docs: mirror original application documentation
- [f796173b](https://github.com/nunovelasco-creator/M_Healt/commit/f796173b26c50b0efcd731ae27b2d4a54acf47fc) · 2026-12-16 — Import pinned M Vitals source with M&#95;HEALT branding and upstream documentation

<!-- M-DOCS:END -->

<!-- M-UPSTREAM-DOCS:BEGIN -->
## M_HEALT — adaptação do projeto original

**Origem:** [cauliflowermossgrape/idrive7-apps](https://github.com/cauliflowermossgrape/idrive7-apps) · [base aceite 24afb6465027](https://github.com/cauliflowermossgrape/idrive7-apps/commit/24afb6465027f4b4cb342251ae7ae306c8643086)

**Alterações específicas da nossa aplicação:** Nome e ícone próprios. Layout, lógica de diagnóstico e funções originais preservados.

**Instalação da versão M:** [M_STORE](https://github.com/nunovelasco-creator/M_STORE#estado-atual--current-status). Não instalar simultaneamente a versão original com o mesmo ID.

### Descrição e imagens do autor original

> As imagens e instruções originais documentam o upstream; não são garantia de que o layout M ou a validação física sejam idênticos.

- **M Vitals** — A sport cluster: rpm, boost (pressures in bar, psi or kPa), speed with the gear (D / S / M + number), power from the iDrive sport display (its % × your car's max power, so stock or tuned engines both read right; kW, hp or PS) and torque (Nm, lb-ft or kgm; in kgm the bar ends at the *Torque gauge max (kgm only)* setting, 100 kgm by default, e.g. 40 for a G20 320i like its factory sport display), coolant and oil temperature, g-forces and more, over several pages, with peak values.  A Fuel & ignition page shows intake air temperature (IAT), high-pressure fuel (HPFP / rail) and low-pressure fuel (LPFP) pressure, ignition timing, boost target against actual boost and requested against actual air charge (with a 5-minute trace of both, BMW DME DIDs 4AB0 / 580B / 480C / 5813 with OBD PID 0x70 as the fallback) and the misfire counter of every cylinder (this driving cycle, OBD service 06; on a V8 with two engine units bank 2's from the second unit), read from the DME over UDS / OBD (standard OBD data IDs, adjustable in `app.json` config.dme), plus how much warmer the intake air is than outside; the Thermals page adds the gearbox temperature from the gearbox unit (EGS, config.dme.egs). Each of these has an Auto / Show / Hide setting, and the tiles share the screen: whatever the car doesn't answer is left out. Tyre pressures (against the car's target) and temperatures are shown large on the Chassis page; its xDrive card can be set to Auto (shown once the car reports all-wheel drive), Show or Hide for rear-wheel-drive cars. When the car's own torque split signal sends nothing, the card reads the torque going to the front axle from the transfer case unit (LMV, UDS `22 DB32`, `app.json` config.xdrive) and estimates the split from engine torque and the gear; the card says where its number comes from. Boost, gearbox oil temperature, the tyre card and tyre temperatures have the same Auto / Show / Hide setting: Auto shows them once the car has sent real data, and a hidden item gives its space to the others. Values outside a plausible range (a tyre at 255 °C) and fields that never change (gearbox oil stuck at 0 °C) count as no data; the raw values the car sends for these go to the log (`raw tyre temperature`, `raw gearbox oil`, `raw FES boost`), to calibrate `app.json` config.scaling. Boost comes from the sport display, or, when that sends nothing usable, from the DME over OBD (charge / manifold pressure minus outside air pressure, candidates in config.dme.boost); the setting Boost from picks one by hand. On a V8 with two engine units, bank 2's boost from the second unit sits beside bank 1's, in the warning colour when the two banks are more than 0.2 bar apart. Dials run from blue to red as they near the redline / boost limit. The rpm bar ends at 6000 for a diesel and 8000 for a petrol, from the *Engine* setting (Auto / Diesel / Petrol, as in Redline); the redline on Auto is 5000 / 7000, on a V8 with two engine units 6500 for an N63 and 7200 for an M car's S63 / S68 (the engine unit's VIN maker code says which: WBS is BMW M GmbH; a US-built X5 / X6, 5YM, keeps 7000; only that code is kept). Redline (4000-9000) and *Rev scale up to* (5000-10000) can be set by hand, as in Redline.

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/media/m_vitals.gif)

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/media/m_vitals_chassis.gif)

![Original car_vitals screenshot](https://raw.githubusercontent.com/cauliflowermossgrape/idrive7-apps/24afb6465027f4b4cb342251ae7ae306c8643086/docs/screens/m_vitals_fuel.png)

[Documentação e instruções originais completas](docs/upstream/README.md) · [Licença original](docs/upstream/LICENSE.original)

<!-- M-UPSTREAM-DOCS:END -->

Adaptação independente da [M Vitals](https://github.com/cauliflowermossgrape/idrive7-apps/tree/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80/apps/car_vitals), para BMW MGU. Mantém o layout e a lógica originais; alterações locais: nome e ícone. ID original `car_vitals` — não instalar em simultâneo com M Vitals.

![M_HEALT](apps/car_vitals/icon.png)

Base upstream: [2.28.8 / f4390c44b0ef](https://github.com/cauliflowermossgrape/idrive7-apps/commit/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80). Versão local 2.28.9 em preparação; ainda sem validação física ou publicação confirmada.

[M_STORE](https://github.com/nunovelasco-creator/M_STORE) · [Política de integração](https://github.com/nunovelasco-creator/M_STORE/blob/main/UPSTREAM_POLICY.md) · [Documentação original](https://github.com/cauliflowermossgrape/idrive7-apps/blob/f4390c44b0ef2a6fd48a4ea2f3a2002b9f58ab80/README.md)

Licença MIT e créditos originais preservados.
