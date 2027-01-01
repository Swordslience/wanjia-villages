# 万家灯火 · 三十七站收口工程

## 离线运行

完整解压多文件站后，用支持 WebGL 2 的 Edge 或 Chrome 打开根目录的 `index.html`。进入站点后，右上角扬声器可分别开启环境声和配乐。换站、切换画质或离开页面都会关闭声音。图录中的“声音试听台”保留全部 22 份原始素材的独听入口。

## 重建

本包在原优化工程的副本上制作。保留 16 组章节源文件、原有压缩模型和贴图、声音素材、各章 THIRD_PARTY.txt 及原署名。源码包附本机 Windows x64 构建依赖。在源码根目录使用 Python 3.10 以上和 Node.js 执行以下命令。其他平台可先运行 `npm ci` 安装对应 esbuild。

```
python -X utf8 rebuild.py
python -X utf8 export_one.py B09 D04
```

第一行生成 `dist`，按 `baseline.json` 逐文件核对 SHA-256，并检查多余文件。第二行可选，按编号生成 `single` 下的独立 HTML。省略编号将导出全部 37 页。章节子目录内的 dist 是中间产物，未合入最终声音与布局。正式交付使用根目录的 dist 与 single。

## 文件与边界

- `chapters` 下各章保留独立开发方式，图录位于 `catalog`。最高画质与课堂档在场景内或图录中选择，URL 可指定 `?tier=ultra` 或 `?tier=classroom`。
- `release/audio` 为用户提供的 22 个 MP3 原件。构建时核对哈希，为每个文件只写一份离线封装。多文件版启用对应声部时才读取。单文件版内嵌该站可能播放的音频，文件会较大，解码仍需主动开启。
- `release/stations.json` 同时供站内与试听台使用，`edits.json` 记录与声音初稿相比的 36 处机位空间修订。`sound.js`、`sound.css`、`desk.html` 和 `compile.py` 负责场景混音、界面、试听与合并。
- `baseline_legacy.json` 为原精修版，`baseline_opt.json` 为本次接手的工程优化版。两份历史清单仅作追溯。
- 本次没有重新合成音乐，没有接入在线音源。原工程的许可、署名与使用范围仍然适用。
