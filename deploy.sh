#!/usr/bin/env bash
# Forge loads this script from the incoming revision. Cron uses --content.
set -eo pipefail
cd /home/forge/martingreenwood.com
state="$HOME/.mg-maintenance"
mkdir -p -m 700 "$state"
exec 9>"$state/build.lock"
flock -w 900 9
if [[ -s "$HOME/.nvm/nvm.sh" ]]; then
  source "$HOME/.nvm/nvm.sh"
  nvm use default
fi

case "${1:-}" in
  --content)
    # Only rebuild a revision that has already passed a full deployment.
    [[ -f "$state/revision" && "$(cat "$state/revision")" == "$(git rev-parse HEAD)" ]] || exit 0
    ;;
  --release)
    git merge --ff-only "${2:?Missing release commit}"
    [[ "$(git rev-parse HEAD)" == "$2" ]] || {
      echo "Checkout is ahead of the requested release" >&2
      exit 1
    }
    ;;
  *) exit 2 ;;
esac

revision=$(git rev-parse HEAD)
digest=$(python3 ops/health.py digest)
if [[ "${1:-}" == --content && -f "$state/digest" && "$(cat "$state/digest")" == "$digest" ]]; then
  exit 0
fi

stage=$(mktemp -d "$state/build.XXXXXXXX")
trap 'rm -rf -- "$stage"' EXIT
git archive "$revision" | tar -x -C "$stage"
for file in .env .env.local .env.production .env.production.local; do
  if [[ -f "$file" ]]; then cp "$file" "$stage/"; fi
done
(
  cd "$stage"
  npm ci --include=dev
  npm run test:unit -- --run
  REFRESH_SEARCH_SNAPSHOT=1 npm run build
)
if [[ "$digest" != "$(python3 ops/health.py digest)" || "$revision" != "$(git rev-parse HEAD)" ]]; then
  echo "Content or source changed during build. Retry required." >&2
  exit 1
fi

# Exchange directories on Linux so even the first migration has no downtime.
python3 ops/promote.py "$stage/dist" dist
if [[ -d "$stage/dist" ]]; then
  if [[ -d "$state/previous" ]]; then mv "$state/previous" "$stage/expired"; fi
  mv "$stage/dist" "$state/previous"
fi
echo "$digest" > "$state/digest"
echo "$revision" > "$state/revision"
