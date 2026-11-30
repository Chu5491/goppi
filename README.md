<p align="center"><b>English</b> · <a href="README.ko.md">한국어</a></p>
<p align="center">
  <picture>
    <source srcset="brand/goppi-logo-dark.svg" media="(prefers-color-scheme: dark)">
    <source srcset="brand/goppi-logo-light.svg" media="(prefers-color-scheme: light)">
    <img src="brand/goppi-logo-light.svg" alt="goppi">
  </picture>
</p>
<p align="center">Forked from OpenCode v1 1.19.5</p>

---

## What goppi is

goppi (고삐, "reins") is a personal fork of the open source AI coding agent [OpenCode](https://github.com/anomalyco/opencode), forked from v1 1.19.5. It is not built or maintained by the OpenCode team and is not affiliated with OpenCode. goppi does not follow upstream releases; it is maintained independently.

What goppi adds (ACP):

- Bridges the question tool to ACP `elicitation/create`.
- For clients without elicitation support (JetBrains and others), shows the choices through `session/request_permission`. Only one choice can be picked, and free-text answers are not possible.
- Exposes the question tool when `OPENCODE_CLIENT=acp` as well.

The internal version (`OPENCODE_VERSION`, the User-Agent, the version the server reports) stays at upstream 1.19.5, and so do the binary name (`opencode`), the config file (`opencode.json`), the environment variables (`OPENCODE_*`) and the data locations. The goppi name appears only in the `--version` output.

## Install — build from source

goppi is not published as a package (npm, Homebrew, install scripts and so on). OpenCode's own install commands install upstream OpenCode, not goppi.

Requirements: git and [Bun](https://bun.sh) 1.4.4 (the `packageManager` in the root `package.json`).

```bash
git clone https://github.com/Chu5491/goppi.git
cd goppi
bun install
cd packages/opencode
OPENCODE_VERSION=1.19.5 bun run script/build.ts --single --skip-install
./dist/opencode-darwin-arm64/bin/opencode --version   # Apple silicon Mac
# goppi-1 (forked from OpenCode v1 1.19.5)
```

- `--single` builds one binary for the machine you build on, at `dist/opencode-<os>-<arch>/bin/opencode` (`script/build.ts`): `opencode-darwin-arm64` on an Apple silicon Mac, `opencode-darwin-x64` on an Intel Mac.
- Without `OPENCODE_VERSION` the version becomes `0.0.0-…`, which fails the plugin version check and also changes the database file name.

Setting up a new machine and connecting clients (Zed, JetBrains): [KICKSTART.md](./KICKSTART.md) (in Korean).

## License

MIT. goppi is based on OpenCode, released under the MIT License; the original copyright notice and permission notice are kept unchanged in [LICENSE](./LICENSE).

> Copyright (c) 2025 opencode

Source: <https://github.com/anomalyco/opencode> (forked at tag `v1.19.5`)
