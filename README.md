# Wanjia Lights · 37 Vernacular Dwellings Around the World

**A real-time WebGL2 museum of world vernacular architecture — 37 walkable dwellings, from a Beijing courtyard and Fujian tulou to an Inuit igloo and an Iraqi reed mudhif. Two quality tiers, ambient sound, and a fully offline build.**

**Live 37-station app:** [Open Wanjia Lights](https://cloud1-d1gbkeavs8f824f83-1447897245.tcloudbaseapp.com/wanjia-city/index.html?v=20270102b) · [Chapter portal](https://g2510.pages.dev/history/twin-cities/wanjia/) · [Sound preview booth](https://cloud1-d1gbkeavs8f824f83-1447897245.tcloudbaseapp.com/wanjia-city/%E5%A3%B0%E9%9F%B3%E8%AF%95%E5%90%AC%E5%8F%B0/index.html?v=20270102b) · [Unified showcase](https://g2510.pages.dev/history/twin-cities/showcase/)

**Offline downloads:** [Offline site ZIP · 81 MB](https://github.com/Swordslience/wanjia-villages/releases/download/wanjia-2027-01-02b/wanjia-2027-01-02b-offline.zip) · [Full source ZIP with Windows build dependencies · 278 MB](https://github.com/Swordslience/wanjia-villages/releases/download/wanjia-2027-01-02b/wanjia-2027-01-02b-source.zip) · or open [`site/index.html`](site/index.html) directly from this repository.

**Companion projects:** [Twin Cities · Beijing & Rome](https://github.com/Swordslience/twin-cities) · [Athens, c. 400 BCE](https://github.com/Swordslience/twin-cities-athens) · [中文说明](README.zh-CN.md)

<table>
  <tr>
    <td width="50%"><img src="docs/readme/01_beijing_courtyard.webp" alt="Beijing three-courtyard siheyuan — real-time render" width="100%"><br><sub><b>Beijing · Three-courtyard siheyuan</b> — axial courtyards, grey-tile roofs and autumn foliage.</sub></td>
    <td width="50%"><img src="docs/readme/02_fujian_tulou.webp" alt="Fujian tulou earthen roundhouse — real-time render" width="100%"><br><sub><b>Fujian · Tulou</b> — rammed-earth ring dwelling and its communal inner court.</sub></td>
  </tr>
  <tr>
    <td width="33%"><img src="docs/readme/03_amazon_ring.webp" alt="Amazonian communal ring house — real-time render" width="100%"><br><sub><b>Amazon · Ring dwelling</b> — thatched communal house.</sub></td>
    <td width="33%"><img src="docs/readme/04_kaiping_diaolou.webp" alt="Kaiping diaolou tower — real-time render" width="100%"><br><sub><b>Kaiping · Diaolou</b> — fortified multi-storey residence.</sub></td>
    <td width="33%"><img src="docs/readme/05_iraqi_mudhif.webp" alt="Iraqi marshland mudhif reed hall — real-time render" width="100%"><br><sub><b>Iraq · Mudhif</b> — arched reed guest hall of the southern marshes.</sub></td>
  </tr>
</table>

## Overview

**Wanjia Lights (万家灯火)** brings together **37 vernacular dwellings from around the world** in one classroom-ready, interactive 3D catalog. Each station is a real-time Three.js scene with architecture that can be inspected from the outside or inside. The collection spans courtyard houses, earthen ring buildings, stilt and pile dwellings, cliff and cave homes, thatched and timber houses, nomadic tents, fortified towers and marshland reed halls — from Beijing, Fujian and Kaiping to the Arctic, the Amazon, the Levant, Central Asia, Southern Africa and beyond.

Every station keeps the original teaching interactions: free roam, touch joystick on tablets, day/dusk/night lighting, guided tours, cutaway/structure views, labels and classroom comparison pages. Everything runs without a backend and can be opened by double-clicking a local file — in a classroom with no reliable network, on a USB drive, or on a teacher’s laptop.

## What makes this edition different

- **Choose a quality tier before entering** — no silent hardware-detection shortcut into Ultra. The catalog and every station without an explicit tier show a mandatory chooser: **Classroom (recommended)** or **Ultra**. The page prepares the safe Classroom tier first; Ultra loads only after you explicitly choose it. You can switch tiers again from the top-right control.
- **Ambient sound on by default** — entering a scene starts the environment bed automatically. If the browser blocks autoplay, a single click/tap anywhere starts it; no need to open the sound panel. **Background music is a separate switch, off by default.** 22 original MP3 layers are mixed by camera space, time of day and teaching state; the Sound Booth lets you audition them individually.
- **Two real tiers** — **Classroom**: lightweight materials, 1024 texture cap, no POM, 2048 shadows, DPR cap 1 with dynamic internal resolution 0.65–1.0×, 512 reflections. **Ultra**: full geometry, PBR/POM materials, full shadows and 1024/2048 reflections.
- **Classroom first** — the interface is Chinese, with large touch targets, keyboard controls, auto-hiding chrome and quiet defaults suitable for projection. All chapter names and content remain the original teaching material.
- **Offline & reproducible** — 240-file multi-page site; 37 optional single-file HTML exports; source tree with rebuild and verification scripts; 22 audio assets checked by SHA-256 during build.

## A selection of the 37 stations

| | | |
|---|---|---|
| **A01** Beijing three-courtyard siheyuan | **A02** Xiangxi stilt house | **A03** Fujian tulou |
| **A04** Inuit snow house | **B09** Amazon communal ring house | **B10** Shanxi cave dwelling |
| **B11** Nanping Huizhou house | **B12** Cuandixia mountain courtyard | **C14** Kaiping diaolou |
| **C03** Shirakawa-go gassho house | **C06** Cappadocia rock-cut dwelling | **D01** Mongolian ger |
| **D03** Hahoe hanok | **D04** Iraqi marshland mudhif | …and 23 more in the catalog |

## Verified delivery

| Check | Result |
|---|---:|
| Ultra-tier render statistics preserved | 37 / 37 |
| Dual-tier offline interaction regression | 74 / 74 |
| Standalone single-page offline runs | 37 / 37 |
| Audio assets verified | 22 / 22 |
| Same-camera comparisons | 51 sets |
| Source rebuild | 240 files, zero diff |

Classroom-tier improvements measured on the same RTX 2060 SUPER: B09 exterior 7.80 → 6.70 ms (−14.1%), B09 interior 5.30 → 4.70 ms (−11.3%), D04 exterior 6.55 → 4.10 ms (−37.4%), D04 interior 5.30 → 3.40 ms (−35.8%). Ultra visuals remain unchanged. **Not yet verified on classroom HD 4600 integrated graphics or low-end Android devices** — those remain the next real-device validation targets.

## Repository layout

```text
site/                 240-file offline website (open site/index.html)
  index.html          Catalog with the mandatory quality chooser
  A01 … D04/          37 stations, manifests and scenes
  pool/               Shared geometry / texture / shader pool
  声音试听台/          Sound booth with 22 original layers
  图版/                Gallery plates and chapter renders
src/                  Rebuildable source: chapters, catalog, release audio, build scripts
  rebuild.py          Builds dist/ and verifies SHA-256 against baseline.json
  export_one.py       Exports independent single-file station HTMLs
  release/            sound.js, gate.js, mix config, stations.json, audio originals
docs/                 Closure report, regression CSV, camera-space edits CSV, README images
```

## Run, rebuild, export

**Offline use:** unzip the offline release or open `site/index.html` from this repo. Use Edge/Chrome with WebGL 2. No server needed.

**Rebuild the site** (Node.js + Python 3.10+):

```bash
cd src
npm ci
python -X utf8 rebuild.py        # builds dist/ and checks all 240 hashes
python -X utf8 export_one.py B09 D04   # optional single-page exports; omit IDs for all 37
```

The release source ZIP includes Windows x64 `node_modules` for an even faster offline rebuild.

## License & third-party assets

- **Original code, interface, documentation and original procedural models** are released under the [MIT License](LICENSE).
- **Third-party assets are not covered by MIT** and remain under their original terms. See [NOTICE.md](NOTICE.md) and every chapter’s `src/chapters/*/THIRD_PARTY.txt`.
  - three.js r170 + addons — MIT; meshoptimizer — MIT.
  - **Quixel Megascans** adapted meshes/textures (chapters `ancient`, `p3`–`p7`, `pair`, `quartet`, `roofs`, `threeforms`, `trio`, `world26`, `world30`, `world33`, `world37`) — **Fab Standard License**; individual assets may **not** be redistributed separately. They are included only as embedded parts of the classroom scenes.
  - **Tripo-derived local masters** (e.g. `ch_03`, `ch_04`, `ch_05` furniture/woodcarving) and other author-supplied masters — generated/provided by the project author; Tripo’s terms apply. Verify before commercial redistribution.
  - **B06 Roman domus portrait** (`quartet` chapter): `rm_09_domus_bust.glb` was supplied locally; identity and external rights are **unverified**. It is included for classroom review only and is not licensed under MIT; replace or clear it before public/commercial reuse.
  - **22 MP3 audio tracks** in `src/release/audio/` were supplied/produced for this project; if any individual recording originates elsewhere, its original terms apply.
  - `p4` cites `bingxijun/chengqilou-study` (MIT, Copyright © 2026 Heikikun) as a study reference; geometry was independently written — license text in the chapter notice.
- **Scope note:** the repository is shared for classroom teaching, research and review. Do not extract, resell or redistribute third-party assets separately; clear the items above before any commercial publication.

## Topics

`threejs` · `webgl` · `vernacular-architecture` · `world-architecture` · `cultural-heritage` · `education` · `history-education` · `digital-humanities` · `3d-reconstruction` · `offline-web-app` · `architecture-history`
