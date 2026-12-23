
#!/bin/bash

set -euo pipefail

cd "$(dirname "$0")/.."

WORKFLOW="ci-cd.yml"
BRANCH="main"
INTERVAL=60

echo "=================================="
echo " GitHub Actions Deployment Watcher"
echo "=================================="

gh auth status

echo "Checking latest successful build..."

LAST_SHA=$(gh run list \
  --workflow "$WORKFLOW" \
  --branch "$BRANCH" \
  --event push \
  --status success \
  --limit 1 \
  --json headSha \
  --jq '.[0].headSha // empty')

echo "Current baseline: ${LAST_SHA:-None}"
echo "Waiting for a new successful build..."

while true; do

  NEW_SHA=$(gh run list \
    --workflow "$WORKFLOW" \
    --branch "$BRANCH" \
    --event push \
    --status success \
    --limit 1 \
    --json headSha \
    --jq '.[0].headSha // empty')

  if [[ -n "$NEW_SHA" && "$NEW_SHA" != "$LAST_SHA" ]]; then

    echo "New successful build detected: $NEW_SHA"

    if ./scripts/deploy-local.sh; then
      LAST_SHA="$NEW_SHA"
      echo "Deployment completed successfully!"
    else
      echo "Deployment failed. Will retry on next check."
    fi

  fi

  sleep "$INTERVAL"

done

