#!/usr/bin/env bash
# Shell example — variables, strings, keywords, functions
set -euo pipefail

readonly APP_NAME="half-moon"
readonly MAX_RETRIES=3
BUILD_DIR="${BUILD_DIR:-./dist}"

log() {
  local level="$1"
  shift
  printf '[%s] %s\n' "$level" "$*"
}

build() {
  log INFO "Building ${APP_NAME}…"
  for attempt in $(seq 1 "$MAX_RETRIES"); do
    if npm run build --silent; then
      log OK "Build succeeded (attempt ${attempt})"
      return 0
    fi
    log WARN "Failed, retrying…"
  done
  log ERROR "Build failed after ${MAX_RETRIES} attempts"
  return 1
}

if [[ ! -d "$BUILD_DIR" ]]; then
  mkdir -p "$BUILD_DIR"
fi

build && log DONE "Deployed to ${BUILD_DIR}"
