# Automated CI/CD Pipeline with GitHub Actions

[![Continuous Integration](https://github.com/kavin0521/03-github-actions-cicd/actions/workflows/ci.yml/badge.svg?branch=main&event=push)](https://github.com/kavin0521/03-github-actions-cicd/actions/workflows/ci.yml)
[![Continuous Delivery](https://github.com/kavin0521/03-github-actions-cicd/actions/workflows/cd.yml/badge.svg)](https://github.com/kavin0521/03-github-actions-cicd/actions/workflows/cd.yml)
![Node.js](https://img.shields.io/badge/Node.js-24%20%7C%2026-green)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue)
![License](https://img.shields.io/badge/License-MIT-yellow)

## Project Overview

An automated CI/CD pipeline demonstrating modern DevOps
practices using GitHub Actions, Node.js, Docker and
GitHub Container Registry (GHCR).

The pipeline automatically validates application code,
runs integration tests, audits dependencies, builds Docker
images and publishes container images after successful
validation of the main branch.

## Features

- Automated continuous integration and delivery
- Node.js 24 and 26 matrix testing
- Seven automated API integration tests
- Dependency vulnerability auditing
- Docker image building and smoke testing
- Container readiness and health checks
- Automated GHCR image publishing
- Latest and commit SHA image tags
- Docker build caching
- Pull request validation
- Main branch protection ruleset
- Non-root container execution
- Least-privilege workflow permissions

## Architecture

```mermaid
flowchart TD
    A[Developer] --> B[Feature Branch]
    B --> C[Pull Request]
    C --> D[GitHub Actions CI]
    D --> E[Node.js 24 Tests]
    D --> F[Node.js 26 Tests]
    E --> G[Docker Build and Health Test]
    F --> G
    G --> H[Merge to Main]
    H --> I[Main Branch CI]
    I --> J[Continuous Delivery]
    J --> K[GitHub Container Registry]
    K --> L[Docker Host]
```

## Technology Stack

| Technology | Purpose |
|---|---|
| Node.js | Application runtime |
| Express.js | REST API framework |
| Helmet | HTTP security headers |
| Supertest | API integration testing |
| Docker | Containerization |
| Docker Compose | Local container management |
| GitHub Actions | CI/CD automation |
| GHCR | Container image registry |
| Git | Version control |

## Run the Published Docker Image

No source code or Node.js installation is required.
Docker must be installed and running.

```bash
docker pull ghcr.io/kavin0521/03-github-actions-cicd:latest

docker run -d \
  --name cicd-api \
  -p 127.0.0.1:5000:5000 \
  ghcr.io/kavin0521/03-github-actions-cicd:latest
```

Visit http://localhost:5000

## Local Development

```bash
git clone https://github.com/kavin0521/03-github-actions-cicd.git
cd 03-github-actions-cicd
npm ci
cp .env.example .env
npm run dev
```

## Run with Docker Compose

```bash
docker compose up -d --build
docker compose ps
docker compose logs api
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Application information |
| GET | /health | Health check |
| GET | /api/version | Runtime and application version |
| GET | /api/info | Project information |
| GET | /api/status | Service operational status |

## Automated Testing

```bash
npm test
npm audit --audit-level=moderate
```

## Continuous Integration

The CI workflow runs on pushes and pull requests targeting
the main branch.

1. Install dependencies using npm ci.
2. Test Node.js versions 24 and 26.
3. Run automated integration tests.
4. Perform dependency security auditing.
5. Build the Docker image.
6. Start and validate the container.
7. Verify application readiness and API version.
8. Collect logs and clean up temporary containers.

## Continuous Delivery

The CD workflow runs after successful CI executions
triggered by pushes to the main branch.

It publishes Docker images to GitHub Container Registry
using the automatically provided GITHUB_TOKEN.

Published images include:

- latest
- sha-COMMIT_SHA

## Troubleshooting Experience

### Container readiness failure

The initial CI pipeline failed with curl exit code 56,
indicating a connection reset during container verification.

The workflow was improved with bounded readiness retries,
container state inspection and diagnostic logging.

The subsequent CI execution completed successfully.

### GHCR access denied

The initial Docker pull returned a registry access denied
error despite the package being public.

After clearing existing registry credentials, both the
commit-specific and latest image tags were downloaded
successfully.

## Project Links

- Repository: https://github.com/kavin0521/03-github-actions-cicd
- Workflows: https://github.com/kavin0521/03-github-actions-cicd/actions
- Container Registry: https://github.com/kavin0521/03-github-actions-cicd/pkgs/container/03-github-actions-cicd

## Security and Scope

- Containers run as a non-root user.
- CI uses read-only repository permissions.
- CD receives package publishing permissions.
- Local container ports are bound to localhost.
- Dependency auditing is included in CI.

This project demonstrates continuous delivery to a
container registry. Automated deployment to a live cloud
server is outside the current project scope.

## Future Improvements

- Container vulnerability scanning with Trivy
- Automated deployment to AWS
- Kubernetes deployment
- Infrastructure as Code with Terraform
- Application monitoring and alerting

## Author

**Kavin S**

AI & Cloud Engineering | DevOps | Software Development

GitHub: https://github.com/kavin0521

## License

This project is licensed under the MIT License.
