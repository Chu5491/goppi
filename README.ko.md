<p align="center"><a href="README.md">English</a> · <b>한국어</b></p>
<p align="center">
  <picture>
    <source srcset="brand/goppi-logo-dark.svg" media="(prefers-color-scheme: dark)">
    <source srcset="brand/goppi-logo-light.svg" media="(prefers-color-scheme: light)">
    <img src="brand/goppi-logo-light.svg" alt="goppi">
  </picture>
</p>
<p align="center">OpenCode v1 1.19.5 에서 갈라짐</p>

---

## goppi 는

goppi(고삐)는 오픈 소스 AI 코딩 에이전트 [OpenCode](https://github.com/anomalyco/opencode) 의 v1 1.19.5 에서 갈라진 개인 포크입니다. OpenCode 팀이 만들거나 관리하지 않으며, OpenCode 와 관계가 없습니다. 원본 릴리스를 따라가지 않고 독자적으로 유지보수합니다.

원본에 더한 것(ACP):

- question 도구를 ACP `elicitation/create` 로 잇습니다.
- elicitation 을 지원하지 않는 클라이언트(JetBrains 등)에서는 `session/request_permission` 으로 선택지를 보여 줍니다. 하나만 고를 수 있고 자유 입력은 안 됩니다.
- `OPENCODE_CLIENT=acp` 일 때도 question 도구를 엽니다.

안쪽 판(`OPENCODE_VERSION` · User-Agent · 서버가 알리는 판)은 원본 1.19.5 그대로이고, 실행 파일 이름(`opencode`) · 설정 파일(`opencode.json`) · 환경 변수(`OPENCODE_*`) · 데이터 자리도 원본과 같습니다. goppi 이름은 `--version` 표시에만 나옵니다.

## 설치 — 소스에서 빌드

goppi 는 묶음 배포(npm · Homebrew · 설치 스크립트 등)를 하지 않습니다. 원본 OpenCode 의 설치 명령은 goppi 가 아니라 원본을 깝니다.

필요한 것: git, [Bun](https://bun.sh) 1.4.4(루트 `package.json` 의 `packageManager`).

```bash
git clone https://github.com/Chu5491/goppi.git
cd goppi
bun install
cd packages/opencode
OPENCODE_VERSION=1.19.5 bun run script/build.ts --single --skip-install
./dist/opencode-darwin-arm64/bin/opencode --version   # Apple silicon Mac
# goppi-1 (forked from OpenCode v1 1.19.5)
```

- `--single` 은 빌드하는 기계용 실행 파일 하나를 `dist/opencode-<os>-<arch>/bin/opencode` 에 만듭니다(`script/build.ts`). Apple silicon Mac 은 `opencode-darwin-arm64`, Intel Mac 은 `opencode-darwin-x64` 입니다.
- `OPENCODE_VERSION` 을 주지 않으면 판이 `0.0.0-…` 으로 찍혀 플러그인 판 검사에 걸리고, 데이터베이스 파일 이름도 바뀝니다.

새 머신 세팅 · 클라이언트(Zed · JetBrains) 연결은 [KICKSTART.md](./KICKSTART.md) 에 있습니다.

## 라이선스

MIT. goppi 는 MIT 라이선스로 배포된 OpenCode 를 바탕으로 하며, 원본의 저작권 고지와 허가 고지를 [LICENSE](./LICENSE) 에 그대로 둡니다.

> Copyright (c) 2025 opencode

원본: <https://github.com/anomalyco/opencode> (갈라진 자리: 태그 `v1.19.5`)
