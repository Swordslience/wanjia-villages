# 万家灯火 · 37 站世界民居（收口版）

《万家灯火》37 站世界民居三维课堂的收口版本：从北京四合院、福建土楼、开平碉楼、因纽特雪屋到亚马孙环居与伊拉克沼泽芦苇客堂，37 个实时 WebGL2 场景统一在一个可离线运行的图录中。本仓库为公开源码与离线成品；原精修版、原优化版在本地完整保留。

## 在线入口

- **章节目录（Cloudflare Pages，第五章）**：<https://g2510.pages.dev/history/twin-cities/wanjia/>
- **直接进入 37 站收口版（腾讯云 COS / CDN）**：<https://cloud1-d1gbkeavs8f824f83-1447897245.tcloudbaseapp.com/wanjia-city/index.html?v=20270102>
- **声音试听台（腾讯云 CDN）**：<https://cloud1-d1gbkeavs8f824f83-1447897245.tcloudbaseapp.com/wanjia-city/%E5%A3%B0%E9%9F%B3%E8%AF%95%E5%90%AC%E5%8F%B0/index.html?v=20270102>
- **所属书籍**：<https://g2510.pages.dev/history/twin-cities/>（第五章 · 万家灯火）

国内访问优先使用腾讯云 CDN；Cloudflare Pages 提供章节目录与离线缓存入口。全站不依赖在线字体、CDN 脚本或第三方运行时。

## 仓库结构

```text
site/                 37 站收口版完整离线站（240 文件，约 110 MB）
  index.html          图录入口；右上角切换最高画质 / 课堂档，声音默认静音
  A01 … D04/          37 个场景页面与 manifest
  pool/               全站共用几何/贴图/着色器资源池（97 个哈希分片）
  声音试听台/          22 份原始环境声/配乐独听、场景混音试听
  图版/、四站对照.html
src/                  可重建源码（16 组章节源文件、图录、release 声音原件、重建与单页导出脚本）
  rebuild.py          python -X utf8 rebuild.py  → dist/，对照 baseline.json 校验 240 文件
  export_one.py       python -X utf8 export_one.py B09 D04 → single/ 独立单页
  chapters/           16 组章节源文件、模型/贴图/压缩资产与各自 THIRD_PARTY.txt
  catalog/            图录与图版源
  release/            声音原件、站表、混音配置与编译脚本
docs/                 收口报告、逐站回归.csv、机位修订.csv
```

## 本地离线运行

解压或直接打开 `site/index.html`（建议用支持 WebGL 2 的 Edge / Chrome；可整包放到 U 盘双击打开，不需要本地服务器或联网）：

1. 图录右上角可切换「最高画质 / 课堂档」，进入站点后右上角也有切档按钮，URL 支持 `?tier=ultra` / `?tier=classroom`。
2. 站内右上角扬声器可分别开启「环境声」与「配乐」，**默认静音，未启用前不分配 AudioContext、不请求音频**。
3. 声音试听台：`site/声音试听台/index.html`；支持独听与场景混音试听，换站或离开页面会自动释放声音。
4. 课堂档：轻材质、贴图上限 1024、关闭 POM、阴影 2048、DPR 封顶 1 + 连续卡顿动态内部比例 0.65–1.0×；水体倒影 512。最高画质保留原几何、材质、POM 与倒影精度。

## 重建源码

`src/` 已包含 Windows x64 构建依赖说明外的全部章节源、压缩模型/贴图、声音原件与各章 `THIRD_PARTY.txt`。在本机 Windows x64 可直接：

```powershell
cd src
python -X utf8 rebuild.py
# 可选：导出独立单页
python -X utf8 export_one.py B09 D04
```

其他平台先在 `src/` 执行 `npm ci` 安装对应平台 esbuild，再运行 `python -X utf8 rebuild.py`。`rebuild.py` 会生成 `dist/` 并对照 `baseline.json` 逐文件核对 SHA-256 与多余文件；`baseline_legacy.json`、`baseline_opt.json` 为历史基线，仅作追溯。章节目录内的 `dist` 为中间产物，未合入最终声音与布局；正式交付使用根目录 `dist` 与 `single`。

## 收口验收摘要

| 检查项目 | 结果 |
|---|---:|
| 最高画质渲染统计一致 | 37/37 |
| 双档离线交互回归 | 74/74 |
| 独立单页离线运行 | 37/37 |
| 音频素材验证 | 22/22 |
| 同机位对照 | 51 组 |
| 源码解压重建 | 240 个文件零差异 |

- **声音修正**：修复试听台取消后仍播放、全部停止失效；核对 367 个机位，修正 36 处室内外判断；弱化鸟鸣电子感、树叶嘶声与静水冒泡，调整多层住宅炉火衰减；37 站全部接入声音、默认静音、环境声与配乐独立控制、按需加载。
- **课堂档性能**（同机 RTX 2060 SUPER，四轮交替复测）：亚马孙环居外景 7.80→6.70 ms（-14.1%），室内 5.30→4.70 ms（-11.3%）；伊拉克客堂外景 6.55→4.10 ms（-37.4%），室内 5.30→3.40 ms（-35.8%）。最高画质保留原几何、材质、POM 与倒影精度。
- **已知限制**：性能实测设备为 RTX 2060 SUPER，尚未覆盖老教室核显（HD4600）与低端安卓真机；部分合成环境声仍有人工感；课堂档水面倒影在连续快速移动时可能短暂滞后。详见 `docs/收口报告.md`。

## 许可与署名

- 本仓库中由本项目制作的代码、场景与文档按 [MIT License](LICENSE) 发布。
- Three.js r170、meshoptimizer 等第三方组件及其许可、各章素材署名见 `NOTICE.md` 与 `src/chapters/*/THIRD_PARTY.txt`；第三方组件不改变其原许可。
- `release/audio` 的 22 份声音原件与场景模型/贴图随项目一并提供用于课堂与学习；若个别素材另有原始授权声明，以原声明为准。
