
#!/bin/bash

set -euo pipefail

IMAGE="nelsonnv/my-devops-app"
DEPLOYMENT="my-devops-app"
CONTAINER="my-devops-app"

echo "=================================="
echo " Local Kubernetes Deployment"
echo "=================================="

# 1. Check GitHub authentication
echo "Checking GitHub authentication..."
gh auth status

# 2. Find latest successful push workflow
echo "Finding latest successful GitHub Actions build..."

SHA=$(gh run list \
  --workflow ci-cd.yml \
  --branch main \
  --event push \
  --status success \
  --limit 1 \
  --json headSha \
  --jq '.[0].headSha // empty')

if [ -z "$SHA" ]; then
  echo "ERROR: No successful push workflow found."
  exit 1
fi

echo "Successful commit: $SHA"

# 3. Check Minikube
echo "Checking Minikube..."

minikube status

kubectl get nodes

# 4. Pull exact Docker image
echo "Pulling Docker image..."

docker pull "$IMAGE:$SHA"

# 5. Update Kubernetes deployment
echo "Updating Kubernetes deployment..."

kubectl set image deployment/$DEPLOYMENT \
  $CONTAINER=$IMAGE:$SHA

# 6. Verify rollout
echo "Waiting for deployment..."

kubectl rollout status deployment/$DEPLOYMENT \
  --timeout=180s

# 7. Show application resources
echo "Checking application pods..."

kubectl get pods -l app=my-devops-app

kubectl get services

echo "=================================="
echo " Deployment completed successfully!"
echo "=================================="

