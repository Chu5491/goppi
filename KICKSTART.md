# KICKSTART — goppi(Chu5491/goppi) 빌드 가이드

이 저장소(goppi)는 [anomalyco/opencode](https://github.com/anomalyco/opencode) v1 1.19.5 에서 갈라져
ACP 관련 패치를 얹고 **직접 빌드해서 쓰는** 용도다. 새 머신에서 세팅할 때 이 문서만 따라가면 된다.

## 1. upstream 과 다른 점

| 커밋 | 내용 |
|---|---|
| `5edc599f3` | question 툴을 ACP `elicitation/create` 로 브리지 (upstream PR #42158) |
| `6ac7b0fbd` | 클라이언트가 elicitation 미지원(JetBrains 등)이면 `session/request_permission` 으로 선택지 표시. 단일 선택만 가능, 자유 입력 불가 |
| `871feaada` | `OPENCODE_CLIENT=acp` 일 때도 question 툴 노출. 환경변수 `OPENCODE_ENABLE_QUESTION_TOOL` 불필요 |
| `e321000d4` | `.husky/pre-push` 가 `packages/opencode` 만 typecheck (전체 typecheck 는 다른 패키지의 환경 의존 오류로 실패) |

기본 브랜치는 `main`(2026-11-30 부터 — 그 전 기본 브랜치 `dev` 는 원격에 그대로 있다). 판마다 `goppi-vX.Y.Z` 태그를 단다(X.Y.Z = `packages/opencode/src/goppi.ts` 의 판 · `goppi-1` 은 번호 매기기 전 판). upstream 릴리스는 따라 머지하지 않는다(v1 1.19.5 에서 갈라진 독자 포크 — 5 번).

판 올리기(GOPPI_VERSION — packages/opencode/src/goppi.ts):
- patch(0.0.x): 쓰는 사람이 알아챌 동작 · 설정이 그대로인 고침 — 결함 고침 · 문서 · 원본 고침 골라 넣기 · 다시 빌드.
- minor(0.x.0): 보이는 동작이 바뀜 — 표시 · 원본 흔적 · 업데이트 길 빼기 · 기본값 · 새 기능.
- 1.0.0: 사용자가 정한다. 판마다 커밋 하나 + 그 커밋에 태그 `goppi-vX.Y.Z` 하나 · 원본 바탕 판이 바뀌면 표시의 앞자리만 바뀐다.

`v2` 브랜치는 upstream `dev`(v2 개발 줄기) 의 미러다 (패치 없음, 빌드 안 함). 갱신: `git fetch origin dev && git push fork origin/dev:v2`

## 2. 사전 준비

- bun `^1.4.4` (루트 `package.json` 의 `packageManager` 기준. 빌드 스크립트가 버전을 검사한다)
- python3 (버전 문자열 추출용, macOS 기본 포함)

```bash
git clone https://github.com/Chu5491/goppi.git ~/.local/src/opencode
cd ~/.local/src/opencode
git remote rename origin fork
git remote add origin https://github.com/anomalyco/opencode.git
```

> remote 이름 규약: `origin` = upstream(anomalyco), `fork` = Chu5491.
> clone 직후에는 `origin` 이 fork 를 가리키므로 위처럼 바꿔 둔다. 이 문서의 명령은 모두 이 규약을 따른다.

## 3. 빌드

```bash
cd ~/.local/src/opencode
bun install

cd packages/opencode
OPENCODE_VERSION=$(python3 -c "import json;print(json.load(open('package.json'))['version'])") \
  bun run script/build.ts --single --skip-install
```

- `--single`: 현재 플랫폼용 바이너리 하나만 만든다.
- `OPENCODE_VERSION` 을 안 주면 브랜치 이름이 `latest` 가 아니라서 `0.0.0-dev-…` 로 찍히고, 플러그인 버전 검사에 걸린다.
- 결과: `packages/opencode/dist/opencode-darwin-arm64/bin/opencode` (Intel Mac 은 `darwin-x64`)

바이너리 연결:

```bash
ln -sf ~/.local/src/opencode/packages/opencode/dist/opencode-darwin-arm64/bin/opencode ~/.local/bin/opencode
opencode --version   # 1.19.5+goppi.0.0.1
```

## 4. 클라이언트 연결

바이너리를 `opencode acp` 로 띄우면 된다. 환경변수는 필요 없다.

### Zed — `~/.config/zed/settings.json`
```json
"agent_servers": {
  "OpenCode": {
    "type": "custom",
    "command": "/Users/<me>/.local/bin/opencode",
    "args": ["acp"]
  }
}
```
elicitation 지원 → 선택지 + 자유 입력 모두 동작.

### JetBrains — `~/.jetbrains/acp.json`
```json
{
  "agent_servers": {
    "OpenCode": {
      "command": "/Users/<me>/.local/bin/opencode",
      "args": ["acp"]
    }
  }
}
```
elicitation 미지원 → permission 다이얼로그로 선택지만 표시.

### Devin Desktop
PATH 에서 `opencode` 를 찾아 `opencode acp` 로 띄운다. `~/.local/bin` 이 PATH 에 있으면 끝.

## 5. upstream 과의 관계

goppi 는 upstream 릴리스를 따라 머지하지 않고 독자적으로 유지보수한다(v1 1.19.5 에서 갈라짐).
upstream 의 고침이 필요하면 그 커밋만 골라 넣는다(`git cherry-pick`).

고친 뒤에는 3 번 빌드 절차를 다시 돌리고, 아래 검증을 거쳐 push 한다:

```bash
cd packages/opencode
bun test --timeout 30000 test/acp/elicitation.test.ts test/cli/acp/elicitation.test.ts
cd ../..
git push fork HEAD:main
```

## 6. 검증

- `opencode --version` 이 `1.19.5+goppi.X.Y.Z` 꼴이다(앞은 원본 바탕 판 · `+goppi.` 뒤는 goppi 판 — `packages/opencode/src/goppi.ts` 한 곳 · 안쪽 판 1.19.5 는 User-Agent · 서버 판에 그대로).
- `OPENCODE_CLIENT=acp opencode serve --port 4096` 을 띄우고
  `curl localhost:4096/experimental/tool/ids` 결과에 `question` 이 있다.
- 클라이언트를 다시 연결하기 전에 옛 프로세스를 정리한다: `pkill -f "opencode acp"`

## 7. 알려진 한계

- JetBrains 에서는 자유 입력 질문이 불가. 클라이언트 쪽 elicitation 지원이 필요하다.
- ACP 패치(1 번 표)는 goppi 가 계속 유지한다 — upstream PR #42158 이 머지돼도 정식 릴리스로 갈아타지 않는다.
- pre-push 가 `packages/opencode` 만 검사하므로 다른 패키지를 건드리는 머지는 CI 를 따로 보지 않는다.
- `~/.bun/install/cache` 에 root 소유 파일이 섞여 install 이 실패하면
  `BUN_INSTALL_CACHE_DIR=~/.bun/install/cache-local` 로 우회한다.
