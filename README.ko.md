<div align="center">

# Marathon Skin for DeepSeek Harness

**DeepSeek Harness를 위한 애시드 인더스트리얼 UI**

[English](README.md) · [简体中文](README.zh.md) · [繁體中文](README.zh-TW.md) · [日本語](README.ja.md) · **한국어**

[![GitHub release](https://img.shields.io/github/v/release/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=A4C639)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/latest) [![Stars](https://img.shields.io/github/stars/yasneg616/marathon-like-deepseek-harness-skin?style=flat-square&color=252B31)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/stargazers) [![MIT](https://img.shields.io/badge/license-MIT-A4C639?style=flat-square)](LICENSE)

[**다운로드 v3.6.6**](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz) · [릴리스](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases) · [문제 신고](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues)

</div>

Marathon의 그래픽 언어에서 영감을 받아 흑연색 패널, 강렬한 강조색, 작업 공간별 정체성, 이벤트 기반 모션을 제공합니다. 호스트의 핵심 컨트롤은 그대로 유지하면서 AI 작업 흐름에 새로운 시각적 경험을 더합니다.

![흑연색 UI 및 작업 공간별 식별 색상(쇼케이스)](docs/media/v31-overview.png)

https://github.com/user-attachments/assets/1bab4359-8ca1-41e9-b98d-17443885f0de

[52초 소개 영상(1080p60)](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.0/DSH-Marathon-v3.6.0-1080p60.mp4)

> 영상은 데모 작업 공간을 사용하며 음악과 일부 전환은 편집 효과입니다. 아래 이미지와 GIF에는 가상 데이터로 만든 쇼케이스도 포함됩니다.

## 주요 특징

### 6개 기업 계약

CyberAcme, Traxus, NuCaloric, MIDA, Arachne, Sekiguchi Genetics 중 하나를 선택해 색상, 그래픽, 배경 모션, 계약 시퀀스를 변경합니다.

![6개 기업 계약](docs/media/v34-companies.jpg)

### 작업 공간 HUD

개별 색상, 번호, 상태 기호, OPS 활동 표시 및 접이식 레일로 실행 중이거나 응답을 기다리는 세션을 확인합니다.

![작업 공간 HUD](docs/media/v32-workspace-switch.gif)

### CORE와 PAPER

DORMANT부터 RAMPANT까지 네 단계의 사고 상태, 종이와 잉크를 연상시키는 밝은 모드 및 사용자 지정 팔레트.

![CORE와 PAPER](docs/media/v33-core-max.png)

![PAPER](docs/media/v33-paper-day.png)

### 모션과 사운드

LED 숫자 전환, 이벤트 기반 도트 효과, 모션 단계 및 모션 감소 설정을 지원합니다. v3.6에는 건너뛸 수 있는 시작 화면과 오프라인 효과음(켜기·작게·끄기)이 추가되었습니다.

### 토큰 활동

작업 공간과 하위 에이전트의 기록된 일별 입출력 토큰을 18주 활동 그리드와 사용자 지정 임계값으로 표시합니다.

![Token activity](docs/media/18-token-activity.gif)

## 빠른 시작

1. `.tgz` 패키지를 다운로드하거나 아래 URL을 복사하세요. 배포 패키지는 Node.js 설치가 필요 없습니다.
2. Harness의 **플러그인 → 플러그인 추가**에서 URL(또는 다운로드한 파일의 절대 경로)을 붙여 넣고 설치 후 활성화합니다. 필요한 경우 재시작하세요.
3. **설정 → 일반 설정 → 스킨 모양**에서 색상, 모션, 소리를 조정합니다. 지원되는 이전 버전에서 업데이트하면 기존 설정이 유지됩니다.

```text
https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/dsh-industrial-acid-skin-3.6.6.tgz
```

Harness에서 플러그인을 비활성화하면 기본 모양으로 돌아갑니다. 제거, 소스 설치 및 선택적 데스크톱 어댑터는 설치 가이드를 참고하세요.

## 호환성

Windows / macOS 지원을 선언합니다. Windows 기본 창 버튼에는 추가 어댑터가 필요 없습니다. macOS의 일부 창 제어에는 손쉬운 사용 권한이 필요할 수 있으며 실제 환경의 제보를 환영합니다.

```text
>=0.2.0-rc.2 <0.2.2-0 || 0.2.2-rc.1 || 0.2.2-rc.2 || 0.2.2-rc.3 || 0.2.2-rc.5 || 0.3.0-rc.1 || 0.3.0-rc.2 || 0.3.0-rc.4 || 0.3.0 || 0.4.0-alpha.1 || 0.4.0-rc.1 || 0.4.0-rc.2 || 0.4.1-alpha.1 || 0.4.1-alpha.2
```

## 문서 및 개발

- [자세한 설치 및 롤백(중국어)](docs/INSTALL.md)
- [릴리스 노트(중국어) v3.6.6](docs/RELEASE-v3.6.6.md)
- [전체 프로젝트 이력 — 기존 README 전문(중국어)](README.history.zh.md)
- [SHA256SUMS.txt](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/releases/download/v3.6.6/SHA256SUMS.txt)

개발에는 Node.js 22 이상이 필요하며 배포 패키지 설치에는 필요하지 않습니다.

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

## 크레딧 및 라이선스

FR0Z3, Siyuan-Zhao770707 등 기여자와 이스터에그를 제안한 Eidhsg에게 감사드립니다. 자세한 크레딧은 기존 README와 릴리스 노트를 참고하세요.

코드는 MIT 라이선스입니다. 글꼴 및 리소스 출처는 글꼴 문서와 기존 README를 참고하세요. [MIT](LICENSE) · [GRID / SIGNAL](assets/fonts/SOURCE.md)

독립적인 비공식 팬 제작 스킨으로, DeepSeek 또는 게임 배급사와 관련이 없습니다.

문제가 발생하면 Harness 버전, OS, 재현 방법과 함께 Issue를 등록해 주세요. [Issues](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/issues) · [Contributors](https://github.com/yasneg616/marathon-like-deepseek-harness-skin/graphs/contributors)

---

[Persona Skin](https://github.com/yasneg616/persona-like-deepseek-harness-skin)
