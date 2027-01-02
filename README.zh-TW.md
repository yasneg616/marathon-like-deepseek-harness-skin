<div align="center">

# Marathon Skin for DeepSeek Harness

**為 DeepSeek Harness 打造的酸性工業視覺系統**

[English](README.md) · [简体中文](README.zh.md) · **繁體中文** · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=A4C639)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=252B31)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-A4C639?style=flat-square)](LICENSE)

[**下載安裝套件 v3.6.6**](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz) · [發行版本](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases) · [問題回報](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues)

</div>

以 Marathon 的平面圖形語言為靈感，為 Harness 帶來石墨灰骨架、酸性色彩、工作區識別系統及事件驅動動態效果。保留主程式核心控制項，讓日常 AI 工作流程擁有獨立的視覺風格。

![石墨灰介面與工作區識別色（展示頁）](docs/media/v31-overview.png)

https://github.com/user-attachments/assets/1bab4359-8ca1-41e9-b98d-17443885f0de

[52 秒展示 PV（1080p60）](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.0/DSH-Marathon-v3.6.0-1080p60.mp4)

> 影片使用示範工作區，配樂及部分轉場為剪輯效果；下方擷圖及動圖部分來自使用虛構資料的獨立展示頁。

## 核心特色

### 六大公司合約

CyberAcme、Traxus、NuCaloric、MIDA、Arachne、Sekiguchi Genetics 六種合約，切換專屬配色、圖形、動態背景及簽約短片。

![六大公司合約](docs/media/v34-companies.jpg)

### 工作區 HUD

獨立識別色、三位數編號、狀態符號、OPS 活動資訊及可收合色條，直觀呈現執行中與等待中的工作階段。

![工作區 HUD](docs/media/v32-workspace-switch.gif)

### CORE 與 PAPER

DORMANT 至 RAMPANT 四檔思考狀態，以及紙墨印刷式日間模式與自訂配色。

![CORE 與 PAPER](docs/media/v33-core-max.png)

![PAPER](docs/media/v33-paper-day.png)

### 動態效果與聲音

LED 編號翻牌、事件驅動點陣、可調動態效果及減少動態效果支援。v3.6 加入可略過的開場及離線音效（開啟、輕聲、關閉）。

### Token 活動

跨工作區與子代理的每日已回報輸入、輸出 token 總量；18 週活動圖及自訂用量門檻。

![Token activity](docs/media/18-token-activity.gif)

## 快速安裝

1. 下載 `.tgz` 安裝套件，或複製下方完整 URL。正式執行套件無需安裝 Node.js。
2. 開啟 Harness **外掛 → 新增外掛**，貼上 URL（或已下載檔案的本機絕對路徑），安裝並啟用；依提示重新啟動。
3. 前往 **設定 → 一般設定 → 外觀** 調整配色、動態效果及音效。從受支援的舊版本升級可保留外觀偏好。

```text
https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz
```

在 Harness 外掛頁停用即可恢復預設外觀。移除、原始碼安裝及選用桌面轉接工具請參閱安裝指南。

## 相容性

宣告支援 Windows / macOS；標準 Windows 視窗按鈕不需要選用轉接工具。macOS 部分視窗操作可能需要輔助使用權限，歡迎 Mac 使用者回報實機狀況。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 文件與開發

- [詳細安裝與還原](docs/INSTALL.md)
- [更新說明 v3.6.6](docs/RELEASE-v3.6.6.md)
- [完整專案歷史 — 原始完整中文介紹（簡體）](README.history.zh.md)
- [SHA256SUMS.txt](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/SHA256SUMS.txt)

原始碼開發需要 Node.js 22 或更新版本；正式安裝套件不需要。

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

## 致謝與授權

感謝 FR0Z3、Siyuan-Zhao770707 等貢獻者，以及提供彩蛋建議的 Eidhsg。完整致謝見歷史介紹及更新說明。

程式碼採 MIT 授權；字型與資源來源請參閱字型說明及原完整介紹。 [MIT](LICENSE) · [GRID / SIGNAL](assets/fonts/SOURCE.md)

獨立、非官方的同人皮膚，與 DeepSeek 或遊戲發行商無隸屬關係。

遇到問題？請提交 Issue，並附上 Harness 版本、作業系統及重現步驟。 [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/graphs/contributors)

---

[Persona Skin](https://github.com/yasneg616/persona-like-deepseek-harness-skin)
