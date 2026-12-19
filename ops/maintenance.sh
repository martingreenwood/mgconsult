#!/usr/bin/env bash
set -e
umask 022
cd "$HOME/.mg-maintenance"
case "$1" in
  uptime|weekly) command=(python3 health.py "$1") ;;
  content)
    site=/home/forge/martingreenwood.com
    [[ -f revision && -f "$site/ops/promote.py" ]] || exit 0
    command=(bash "$site/deploy.sh" --content) ;;
  *) exit 2 ;;
esac
exec 8>"$1.lock"
flock -n 8 || exit 0
status=0
timeout 25m "${command[@]}" > "$1.tmp" 2>&1 || status=$?
echo "$(date -u -Is) exit=$status" >> "$1.tmp"
mv "$1.tmp" "$1.log"
if (( status )); then
  cp "$1.log" "$1.last-failure"
fi
exit "$status"
