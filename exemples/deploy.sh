#!/usr/bin/env bash
# Exemple Shell — variables, chaînes, mots-clés, fonctions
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
  log INFO "Compilation de ${APP_NAME}…"
  for attempt in $(seq 1 "$MAX_RETRIES"); do
    if npm run build --silent; then
      log OK "Build réussi (tentative ${attempt})"
      return 0
    fi
    log WARN "Échec, nouvelle tentative…"
  done
  log ERROR "Build impossible après ${MAX_RETRIES} tentatives"
  return 1
}

if [[ ! -d "$BUILD_DIR" ]]; then
  mkdir -p "$BUILD_DIR"
fi

build && log DONE "Déployé dans ${BUILD_DIR}"
