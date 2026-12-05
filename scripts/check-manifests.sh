#!/usr/bin/env bash
# Each manifest's id must equal its folder name and name Maurice as author.
set -euo pipefail
rc=0
for m in "$@"; do
  dir=$(basename "$(dirname "$m")")
  id=$(node -p "require('./$m').id")
  author=$(node -p "require('./$m').author")
  [[ $id == "$dir" ]] || {
    echo "$m: id '$id' != folder '$dir'"
    rc=1
  }
  [[ $author == "Maurice Frank" ]] || {
    echo "$m: author '$author' != 'Maurice Frank'"
    rc=1
  }
done
exit $rc
