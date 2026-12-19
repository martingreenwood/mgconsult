# Paste this entire launcher into Forge's deployment script.
set -eo pipefail
cd /home/forge/martingreenwood.com
branch="${FORGE_SITE_BRANCH:-main}"
git fetch origin "refs/heads/$branch"
release=$(git rev-parse --verify 'FETCH_HEAD^{commit}')
git cat-file -e "$release:ops/promote.py"
git cat-file -e "$release:ops/health.py"
launcher=$(git show "$release:deploy.sh")
grep -q '^  --release)' <<< "$launcher"
bash -c "$launcher" deploy.sh --release "$release"
