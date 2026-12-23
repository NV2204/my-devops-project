
#!/bin/bash

set -euo pipefail

IMAGE="nelsonnv/my-devops-app"
DEPLOYMENT="my-devops-app"
CONTAINER="my-devops-app"
NAMESPACE="default"

echo "=================================="
echo " Automatic Minikube Deployment"
echo "=================================="

# 1. Verify GitHub authentication
echo "Checking GitHub authentication..."
gh auth status

# 2. Get the latest completed push workflow
echo "Checking latest GitHub Actions build..."

RUN=$(gh run list \
  --workflow ci-cd.yml \
  --branch main \
  --event push \
  --limit 1 \
  --json status,conclusion,headSha)

SHA=$(echo "$RUN" | jq -r '.[0].headSha // empty')
STATUS=$(echo "$RUN" | jq -r '.[0].status // empty')
CONCLUSION=$(echo "$RUN" | jq -r '.[0].conclusion // empty')

if [ -z "$SHA" ]; then
  echo "No GitHub Actions run found."
  exit 1
fi

if [ "$STATUS" != "completed" ] || [ "$CONCLUSION" != "success" ]; then
  echo "Latest workflow has not succeeded. Skipping deployment."
  exit 0
fi

echo "Successful commit: $SHA"

# 3. Verify Minikube
echo "Checking Minikube..."
minikube status
kubectl get nodes

# 4. Apply Kubernetes resources
echo "Applying Kubernetes manifests..."
kubectl apply -f k8s/

# 5. Check whether this version is already deployed
CURRENT_IMAGE=$(kubectl get deployment "$DEPLOYMENT" \
  -n "$NAMESPACE" \
  -o jsonpath='{.spec.template.spec.containers[?(@.name=="my-devops-app")].image}' \
  2>/dev/null || true)

TARGET_IMAGE="$IMAGE:$SHA"

if [ "$CURRENT_IMAGE" = "$TARGET_IMAGE" ]; then
  echo "This commit is already deployed: $SHA"
  exit 0
fi

# 6. Update deployment to exact Git commit image
echo "Deploying image: $TARGET_IMAGE"

kubectl set image deployment/"$DEPLOYMENT" \
  "$CONTAINER=$TARGET_IMAGE" \
  -n "$NAMESPACE"

# 7. Wait for successful rollout
echo "Waiting for Kubernetes rollout..."

kubectl rollout status deployment/"$DEPLOYMENT" \
  -n "$NAMESPACE" \
  --timeout=180s

# 8. Verify deployment
echo "Checking pods..."
kubectl get pods -n "$NAMESPACE" -l app=my-devops-app

echo "Checking services..."
kubectl get services -n "$NAMESPACE"

echo "=================================="
echo "Deployment completed successfully!"
echo "Commit: $SHA"
echo "=================================="
