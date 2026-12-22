#!/usr/bin/env bash
# Self-check for deploy_extract.php: it unzips only with the right token on remaxforge.com.
# Run from anywhere: bash .github/scripts/test_deploy_extract.sh   (needs php with zip, zip, curl)
set -uo pipefail
here=$(cd "$(dirname "$0")" && pwd)
dir=$(mktemp -d)
php -S 127.0.0.1:8765 -t "$dir" >/dev/null 2>&1 & pid=$!
trap 'kill $pid; rm -rf "$dir"' EXIT
sleep 1

setup() {
  rm -rf "${dir:?}"/*
  sed 's/__SECRET_TOKEN__/t0k/' "$here/deploy_extract.php" > "$dir/deploy_extract.php"
  (cd "$dir" && echo hi > page.txt && zip -q deploy.zip page.txt && rm page.txt)
}
call() { curl -s -H "Host: $1" "http://127.0.0.1:8765/deploy_extract.php?token=$2"; }
fail() { echo "FAIL: $1"; exit 1; }

setup; { call remaxforge.com wrong | grep -q Unauthorized && [ -f "$dir/deploy.zip" ]; } \
  || fail "wrong token must change nothing"
setup; { call steelmanufacturer.in t0k | grep -q 'Wrong site' && [ ! -e "$dir/deploy.zip" ] \
  && [ ! -e "$dir/deploy_extract.php" ] && [ ! -e "$dir/page.txt" ]; } \
  || fail "other host must unzip nothing and remove the deploy files"
setup; { call WWW.remaxforge.com:443 t0k | grep -q DEPLOY_SUCCESS && [ -f "$dir/page.txt" ] \
  && [ ! -e "$dir/deploy.zip" ]; } || fail "remaxforge.com must unzip"
echo "deploy_extract.php self-check passed"
