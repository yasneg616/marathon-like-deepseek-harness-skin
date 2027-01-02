<div align="center">

# Marathon Skin for DeepSeek Harness

**Acid industrial interfaces for DeepSeek Harness**

**English** · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · [한국어](README.ko.md)

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=A4C639)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=252B31)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-A4C639?style=flat-square)](LICENSE)

[**Download v3.6.6**](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz) · [Releases](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases) · [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues)

</div>

Transform Harness into a graphic, industrial interface inspired by Marathon. Graphite panels, acid accents, workspace identities and event-driven motion give your day-to-day AI workflows a distinctive visual system without replacing the host’s core controls.

![Graphite interface and workspace signal colors (showcase)](docs/media/v31-overview.png)

https://github.com/user-attachments/assets/1bab4359-8ca1-41e9-b98d-17443885f0de

[52-second launch film (1080p60)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.0/DSH-Marathon-v3.6.0-1080p60.mp4)

> The video uses demo workspaces; music and some transitions are editorial effects. Screenshots and GIFs below include labeled showcase fixtures with sample data.

## Highlights

### Contract identities

Choose one of six corporate contracts: CyberAcme, Traxus, NuCaloric, MIDA, Arachne or Sekiguchi Genetics. Each changes the palette, typography accents, ambient motion and signing sequence.

![Contract identities](docs/media/v34-companies.jpg)

### Workspace HUD

Individual colors, numbered workspaces, status glyphs, OPS activity and a collapsible rail make active and waiting sessions easy to identify.

![Workspace HUD](docs/media/v32-workspace-switch.gif)

### CORE & PAPER

Four reasoning states from DORMANT to RAMPANT, plus a paper-and-ink light mode and configurable palettes.

![CORE & PAPER](docs/media/v33-core-max.png)

![PAPER](docs/media/v33-paper-day.png)

### Motion & sound

LED digit transitions, event-driven dot fields, optional motion levels and reduced-motion support. v3.6 adds a skippable opening sequence and offline sound cues (on, quiet or off).

### Token activity

An 18-week activity grid, adjustable thresholds and daily reported input/output token totals across workspaces, including agents.

![Token activity](docs/media/18-token-activity.gif)

## Quick start

1. Download the `.tgz` package or copy its direct URL below. No Node.js installation is needed for the release package.
2. In Harness, open **Plugins → Add Plugin**, paste the URL (or the downloaded file’s absolute path), install and enable it. Restart if prompted.
3. Open **Settings → General → Skin appearance** to configure color, motion and sound. Existing settings are retained when upgrading from supported earlier releases.

```text
https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz
```

Disable the plugin in Harness to return to the default appearance. See the installation guide for removal, source installation and the optional desktop adapter.

## Compatibility

Declared support: Windows / macOS; the standard Windows caption does not need the optional adapter. Some macOS window operations may require accessibility permissions; further Mac testing is welcome.

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## Documentation & development

- [Detailed installation and rollback](docs/INSTALL.md)
- [Release notes v3.6.6](docs/RELEASE-v3.6.6.md)
- [Full project history — Previous full README (Chinese)](README.history.zh.md)
- [SHA256SUMS.txt](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/SHA256SUMS.txt)

Requires Node.js 22+ for development; not needed for release installation.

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

## Credits & license

Thanks to contributors, including FR0Z3 and Siyuan-Zhao770707, and Eidhsg for the easter-egg suggestion. See the historical README and release notes for detailed credits.

MIT for the code. See the font source notes and the original README for asset provenance. [MIT](LICENSE) · [GRID / SIGNAL](assets/fonts/SOURCE.md)

An independent, unofficial fan-made skin; not affiliated with DeepSeek or the game publishers.

Found a bug? Open an issue with your Harness version, OS and reproduction steps. [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/graphs/contributors)

---

[Persona Skin](https://github.com/yasneg616/persona-like-deepseek-harness-skin)
