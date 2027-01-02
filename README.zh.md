<div align="center">

# Marathon Skin for DeepSeek Harness

**为 DeepSeek Harness 打造的酸性工业视觉系统**

[English](README.md) · **简体中文** · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=A4C639)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=252B31)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-A4C639?style=flat-square)](LICENSE)

[**下载安装包 v3.6.6**](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz) · [发行版本](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases) · [问题反馈](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues)

</div>

以 Marathon 的平面图形语言为灵感，为 Harness 带来石墨灰骨架、酸性色彩、工作区识别系统和事件驱动动效。保留宿主核心控件，让日常 AI 工作流拥有独立的视觉风格。

![石墨灰界面与工作区识别色（展示页）](docs/media/v31-overview.png)

https://github.com/user-attachments/assets/1bab4359-8ca1-41e9-b98d-17443885f0de

[52 秒演示 PV（1080p60）](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.0/DSH-Marathon-v3.6.0-1080p60.mp4)

> 视频使用演示工作区，配乐与部分转场为剪辑效果；下方截图和动图部分来自使用虚构数据的独立展示页。

## 核心特色

### 六大公司合约

CyberAcme、Traxus、NuCaloric、MIDA、Arachne、Sekiguchi Genetics 六种合约，切换专属配色、图形、动态背景与签约短片。

![六大公司合约](docs/media/v34-companies.jpg)

### 工作区 HUD

独立识别色、三位编号、状态符号、OPS 活动信息与可折叠色条，直观呈现运行中和等待中的会话。

![工作区 HUD](docs/media/v32-workspace-switch.gif)

### CORE 与 PAPER

DORMANT 至 RAMPANT 四档思考状态，以及纸墨印刷式白天模式与自定义配色。

![CORE 与 PAPER](docs/media/v33-core-max.png)

![PAPER](docs/media/v33-paper-day.png)

### 动效与声音

LED 编号翻牌、事件驱动点阵、可调动效及减少动态效果支持。v3.6 加入可跳过的开场与离线音效（开启、轻声、关闭）。

### Token 活动

跨工作区与子代理的每日已报告输入、输出 token 总量；18 周活动图与自定义用量界限。

![Token activity](docs/media/18-token-activity.gif)

## 快速安装

1. 下载 `.tgz` 安装包，或复制下方完整 URL。正式运行包无需安装 Node.js。
2. 打开 Harness **插件 → 添加插件**，粘贴 URL（或已下载文件的本机绝对路径），安装并启用；提示重启时重启。
3. 进入 **设置 → 通用设置 → 皮肤外观** 调整颜色、动效与音效。从受支持的旧版本升级可保留原外观偏好。

```text
https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz
```

在 Harness 插件页停用即可恢复默认外观。卸载、源码安装及可选桌面适配器请参阅安装指南。

## 兼容性

声明支持 Windows / macOS；标准 Windows 窗口按钮无需可选适配器。macOS 部分窗口操作可能需要辅助功能权限，欢迎 Mac 用户实机反馈。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 文档与开发

- [详细安装与回退](docs/INSTALL.md)
- [更新说明 v3.6.6](docs/RELEASE-v3.6.6.md)
- [完整项目历史 — 原完整中文介绍](README.history.zh.md)
- [SHA256SUMS.txt](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/SHA256SUMS.txt)

源码开发需要 Node.js 22 或更新版本；正式安装包不需要。

```sh
npm run build
npm run check
npm test
npm pack
```

```sh
node tools/serve-showcase.cjs
```

[Showcase](http://127.0.0.1:19411/docs/showcase/next.html)

## 致谢与许可

感谢 FR0Z3、Siyuan-Zhao770707 等贡献者，以及提供彩蛋建议的 Eidhsg。完整致谢见历史介绍及更新说明。

代码采用 MIT 许可证；字体和资源来源见字体说明与原完整介绍。 [MIT](LICENSE) · [GRID / SIGNAL](assets/fonts/SOURCE.md)

独立、非官方的同人皮肤，与 DeepSeek 或游戏发行商无隶属关系。

遇到问题？请提交 Issue，并附上 Harness 版本、操作系统和复现步骤。 [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/graphs/contributors)

---

[Persona Skin](https://github.com/yasneg616/persona-like-deepseek-harness-skin)
