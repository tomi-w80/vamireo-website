#!/bin/sh
# Aktualisiert die Website auf dem Docker-Server, wenn es auf GitHub (Branch main)
# etwas Neues gibt. Ohne Änderungen passiert nichts.
# Gedacht für einen Cronjob, siehe deploy/cron/vamireo-website.
set -eu

REPO_DIR="$(cd "$(dirname "$0")/.." && pwd)"
BRANCH="${UPDATE_BRANCH:-main}"
LOCK="/tmp/vamireo-website-update.lock"

log() { echo "$(date '+%Y-%m-%d %H:%M:%S') $*"; }

# Nicht doppelt laufen, falls ein Bau länger dauert
exec 9>"$LOCK"
if ! flock -n 9; then
    log "Update läuft bereits, übersprungen."
    exit 0
fi

cd "$REPO_DIR"
git fetch --quiet origin "$BRANCH"

LOKAL="$(git rev-parse HEAD)"
ENTFERNT="$(git rev-parse "origin/$BRANCH")"
[ "$LOKAL" = "$ENTFERNT" ] && exit 0

log "Neue Version gefunden: ${LOKAL%"${LOKAL#???????}"} -> ${ENTFERNT%"${ENTFERNT#???????}"}"
git merge --quiet --ff-only "origin/$BRANCH"
docker compose up -d --build --quiet-pull 2>&1 | tail -n 3
docker image prune -f >/dev/null
log "Website aktualisiert."
