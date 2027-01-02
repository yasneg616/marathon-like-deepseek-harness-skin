<div align="center">

# Marathon Skin for DeepSeek Harness

**DeepSeek Harness のためのアシッド・インダストリアル UI**

[English](README.md) · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · **日本語** · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=A4C639)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=252B31)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-A4C639?style=flat-square)](LICENSE)

[**ダウンロード v3.6.6**](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz) · [リリース](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases) · [不具合報告](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues)

</div>

Marathon のグラフィック表現を着想源に、グラファイト調のパネル、鮮烈なアクセント、ワークスペース識別、イベント連動のアニメーションを実装。ホストの主要な操作を置き換えず、日常の AI ワークフローを新しい視覚言語で彩ります。

![グラファイト調 UI とワークスペース識別色（展示用ページ）](docs/media/v31-overview.png)

https://github.com/user-attachments/assets/1bab4359-8ca1-41e9-b98d-17443885f0de

[52 秒の紹介 PV（1080p60）](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.0/DSH-Marathon-v3.6.0-1080p60.mp4)

> 映像はデモ用ワークスペースを使用し、音楽と一部のトランジションは編集演出です。以下の画像・GIF には架空データの展示用ページも含まれます。

## 主な機能

### 6 社のコントラクト

CyberAcme、Traxus、NuCaloric、MIDA、Arachne、Sekiguchi Genetics。配色、グラフィック、背景演出、契約シーケンスが切り替わります。

![6 社のコントラクト](docs/media/v34-companies.jpg)

### ワークスペース HUD

個別の色、番号、状態アイコン、OPS の活動表示、折りたたみレールで実行中・応答待ちを把握できます。

![ワークスペース HUD](docs/media/v32-workspace-switch.gif)

### CORE と PAPER

DORMANT から RAMPANT までの 4 段階の思考状態、紙とインクをイメージしたライトモード、カスタム配色。

![CORE と PAPER](docs/media/v33-core-max.png)

![PAPER](docs/media/v33-paper-day.png)

### モーションとサウンド

LED 数字の切り替え、イベント連動のドット表現、モーション設定と視覚効果軽減に対応。v3.6 ではスキップ可能な起動画面とオフライン効果音（オン・小音量・オフ）を追加。

### トークン使用量

各ワークスペースやサブエージェントで記録された日別の入出力トークンを、18 週間のグリッドとカスタムしきい値で表示します。

![Token activity](docs/media/18-token-activity.gif)

## クイックスタート

1. `.tgz` をダウンロードするか、以下の URL をコピーします。配布パッケージの利用に Node.js は不要です。
2. Harness で **プラグイン → プラグインを追加** を開き、URL（またはローカルファイルの絶対パス）を貼り付けてインストール・有効化します。必要に応じて再起動します。
3. **設定 → 一般設定 → スキン外観** から配色、モーション、サウンドを調整できます。対応する旧版からの更新では外観設定を引き継ぎます。

```text
https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz
```

プラグインを無効にすることで既定の外観に戻せます。削除、ソースからのインストール、任意のデスクトップアダプターは導入ガイドを参照してください。

## 互換性

Windows / macOS を対応対象として宣言しています。Windows の標準ウィンドウ操作に追加アダプターは不要です。macOS の一部操作ではアクセシビリティ権限が必要になる場合があります。実機での報告を歓迎します。

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## ドキュメントと開発

- [インストールと復元の詳細（中国語）](docs/INSTALL.md)
- [リリースノート（中国語） v3.6.6](docs/RELEASE-v3.6.6.md)
- [これまでの更新履歴 — 旧 README 全文（中国語）](README.history.zh.md)
- [SHA256SUMS.txt](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/SHA256SUMS.txt)

開発には Node.js 22 以上が必要です。配布パッケージの導入には不要です。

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

## 謝辞とライセンス

FR0Z3、Siyuan-Zhao770707 などの貢献者、およびイースターエッグの提案者 Eidhsg に感謝します。詳細は旧 README とリリースノートをご覧ください。

コードは MIT ライセンス。フォントおよび素材の出典はフォント資料と旧 README を参照してください。 [MIT](LICENSE) · [GRID / SIGNAL](assets/fonts/SOURCE.md)

独立した非公式のファンメイドスキンであり、DeepSeek やゲームの権利元とは関係ありません。

不具合は、Harness のバージョン、OS、再現手順を添えて Issue に報告してください。 [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/graphs/contributors)

---

[Persona Skin](https://github.com/yasneg616/persona-like-deepseek-harness-skin)
