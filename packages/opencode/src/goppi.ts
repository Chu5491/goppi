// goppi's own version, the one place it is set. The --version display is
// `<upstream base>+goppi.<GOPPI_VERSION>` (semver build metadata); the inner version
// (OPENCODE_VERSION, User-Agent, server version, database name) stays the upstream base.
export const GOPPI_VERSION = "0.0.1"

export const goppiVersionText = (base: string) => `${base}+goppi.${GOPPI_VERSION}`
