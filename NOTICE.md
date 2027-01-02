# Notices and Third-Party Assets

This repository’s **original code, interface, build scripts, documentation and original procedural models/patterns** are released under the root [MIT License](LICENSE). Third-party software, textures, models and audio listed below keep their own licenses and are **not** relicensed by the project MIT license.

本仓库中由本项目制作的代码、界面、构建脚本、文档与原创程序化几何/纹样按根目录 [MIT License](LICENSE) 发布；下列第三方组件与素材保留各自原许可，不属于 MIT 授权范围。

## Runtime software / 运行库

| Component | License | Notes |
|---|---|---|
| three.js r170 and addons | MIT | Copyright © 2010–2024 three.js authors; license text in each `src/chapters/*/THIRD_PARTY.txt` |
| meshoptimizer decoder | MIT | Copyright (C) 2016–2025 Arseny Kapoulkine; license text in chapter notices |
| Build dependencies (`src/package.json`, `src/package-lock.json`) | Per package | esbuild, sharp and other build tools keep their own licenses; not vendored in git |

## Third-party and restricted assets / 第三方与受限素材

- **Quixel Megascans adapted assets — Fab Standard License.** Chapters `ancient`, `p3`, `p4`, `p5`, `p6`, `p7`, `pair`, `quartet`, `roofs`, `threeforms`, `trio`, `world26`, `world30`, `world33`, `world37` contain adapted Megascans meshes, compressed geometry and/or resized WebP maps. Listings and Fab EULA link are recorded in each chapter’s `THIRD_PARTY.txt`. The notices state **“Do not redistribute individual assets.”** These assets are embedded only as parts of the educational scenes; they are not separately licensed by this repository. Review the Fab Standard License/EULA before reusing or redistributing them.
- **Tripo-derived local masters.** Several scenes use models generated or supplied locally by the project author with Tripo (for example `ch_03`, `ch_04`, `ch_05` in `p7` and `pair`; other local Wanjia masters referenced in chapter notices). Tripo’s own terms apply to those masters; verify them before commercial publication.
- **B06 Roman domus portrait (`chapters/quartet`).** `rm_09_domus_bust.glb` was supplied locally for classroom review. Its identity and external rights are **unverified**. It is **not** covered by MIT, is included for classroom review only, and should be replaced or cleared before public/commercial reuse.
- **Existing local Wanjia resource pool.** Wood, brick, tile, flagstone, rock and bark maps and Banpo texture derivatives come from the project’s existing local resource pool (see chapter notices). Their original terms remain applicable.
- **Audio.** `src/release/audio/` contains 22 MP3 tracks supplied/produced for this project (and embedded as offline capsules in `site/声音试听台/`). They are included for classroom use with this project; if any individual recording originated elsewhere, its original license/terms apply.
- **Study reference (`p4`).** `bingxijun/chengqilou-study` (MIT, Copyright (c) 2026 Heikikun) is cited as a study reference; geometry was independently written. License text is preserved in `src/chapters/p4/THIRD_PARTY.txt`.
- **Per-chapter notices.** Each `src/chapters/*/THIRD_PARTY.txt` is the authoritative local record for that chapter’s third-party components and asset sources; they are preserved unmodified in this repository.

## Scope / 授权范围说明

MIT covers only original project code, interface, documentation and original procedural content. It does **not** grant rights to the third-party assets above, trademarks, or any content whose rights remain with others. The repository is shared for classroom teaching, research and review: do not extract, resell or redistribute third-party assets separately, and clear the items above before any commercial publication. 本项目代码按 MIT 开源；第三方素材（含 Quixel Megascans、Tripo 生成母模、来源未核验的 B06 肖像与声音原件）不属于 MIT 授权，单独再利用或商业发布前须按各自原条款核对并清理。
