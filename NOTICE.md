# 第三方组件与素材署名

本仓库代码与自制场景按根目录 `LICENSE`（MIT）发布；下列第三方组件、各行/各章中的原始声明保留其原许可，不受 MIT 许可改变。

## 运行库

- **Three.js r170 及 addons** — MIT License，Copyright © 2010-2024 three.js authors。完整许可见各章 `src/chapters/*/THIRD_PARTY.txt` 与源码池内许可头。
- **meshoptimizer** — MIT License，Copyright (C) 2016-2025 Arseny Kapoulkine。解码器与许可见各章 `THIRD_PARTY.txt` 及 `node_modules/meshoptimizer/LICENSE.md`（构建时安装）。
- **esbuild / sharp** — 仅构建期依赖，不随 `src/` 提交（`npm ci` 安装）；许可为 MIT / Apache-2.0（见 `src/package-lock.json` 对应包）。
- 其他随章节打包的第三方组件，以 `src/chapters/*/THIRD_PARTY.txt` 原文为准。

## 场景素材与声音

- 37 站场景的建筑模型、程序化几何、贴图、图版与界面由本项目制作/整理；个别引用素材的署名与许可保留在各章 `THIRD_PARTY.txt` 及源文件注释中。
- `src/release/audio/` 的 22 份 MP3 与 `site/声音试听台/` 的离线封装由项目提供，用于本课堂课件的试听与场景混音；原始工程的权利与使用范围仍然适用。
- 本仓库不包含 Tripo、Megascans 等第三方平台的账号、密钥或未授权原始素材包；如后续使用外部素材，请按各自平台许可另行核对。

## 历史版本

本收口版基于《万家灯火》37 站精修版与工程优化版的独立本地副本制作；原精修版与原优化版完整保留于项目作者的本地交付目录，未在本仓库内重复发布。
