# Trigger Rollout Workflow# Trigger Rollout Workflow# Trigger Rollout Workflow



A GitHub Action that triggers workflows in rollout repositories using GitHub API repository dispatch events.



## What it doesA GitHub Action that triggers workflows in rollout repositories using GitHub API repository dispatch events.A GitHub Action that triggers workflows in rollout repositories using GitHub API repository dispatch events.



This action provides a seamless way to trigger rollout workflows in target repositories by sending repository dispatch events with structured payloads containing service deployment information.



## Features## What it does## What it does



- ✅ **Repository Dispatch**: Triggers workflows using GitHub's repository dispatch API

- 🔄 **Flexible Configuration**: Configurable event types and target repositories

- 📦 **Rich Metadata**: Includes workflow context, commit information, and custom metadataThis action provides a seamless way to trigger rollout workflows in target repositories by sending repository dispatch events with structured payloads containing service deployment information.This action provides a seamless way to trigger rollout workflows in target repositories by sending repository dispatch events with structured payloads containing service deployment information.

- 🔒 **Secure**: Uses GitHub tokens with appropriate repository permissions

- 🎯 **Service-Oriented**: Designed for microservice deployment workflows



## Inputs## Features## Features



| Input | Description | Required | Default |

|-------|-------------|----------|---------|

| `github-token` | GitHub token with repo permissions for rollout repository | ✅ | - |- ✅ **Repository Dispatch**: Triggers workflows using GitHub's repository dispatch API- ✅ **Repository Dispatch**: Triggers workflows using GitHub's repository dispatch API

| `event-type` | Event type for the repository dispatch | ❌ | `add-rollout` |

| `target-repo-owner` | Owner of the repository to trigger the dispatch in | ✅ | - |- 🔄 **Flexible Configuration**: Configurable event types and target repositories- 🔄 **Flexible Configuration**: Configurable event types and target repositories

| `target-repo-name` | Name of the repository to trigger the dispatch in | ✅ | - |

| `service-name` | Name of the service to rollout | ✅ | - |- 📦 **Rich Metadata**: Includes workflow context, commit information, and custom metadata- � **Rich Metadata**: Includes workflow context, commit information, and custom metadata

| `namespace` | Kubernetes namespace for the service | ✅ | - |

| `committer-email` | Email of the person or system triggering the rollout | ❌ | `github-actions@github.com` |- 🔒 **Secure**: Uses GitHub tokens with appropriate repository permissions- 🔒 **Secure**: Uses GitHub tokens with appropriate repository permissions

| `committer-name` | Name of the person or system triggering the rollout | ❌ | `GitHub Actions` |

| `requester` | Identifier for the requester of the rollout | ❌ | `github-actions` |- 🎯 **Service-Oriented**: Designed for microservice deployment workflows- 🎯 **Service-Oriented**: Designed for microservice deployment workflows



## Outputs



| Output | Description |## Inputs## Requirements

|--------|-------------|

| `success` | Whether the dispatch was successful |

| `response-status` | HTTP response status from the API call |

| `dispatch-id` | Unique ID for this dispatch event || Input | Description | Required | Default |All dependencies auto-install if missing:



## Usage|-------|-------------|----------|---------|- Bash shell (pre-installed on macOS/Linux)



### Basic Example| `github-token` | GitHub token with repo permissions for rollout repository | ✅ | - |- OpenSSL, jq, S3-compatible CLI



```yaml| `event-type` | Event type for the repository dispatch | ❌ | `add-rollout` |

- name: Trigger Rollout

  uses: your-org/trigger-repo-event@v1| `target-repo-owner` | Owner of the repository to trigger the dispatch in | ✅ | - |## Installation

  with:

    github-token: ${{ secrets.ROLLOUT_REPO_TOKEN }}| `target-repo-name` | Name of the repository to trigger the dispatch in | ✅ | - |

    target-repo-owner: 'your-org'

    target-repo-name: 'rollout-repo'| `service-name` | Name of the service to rollout | ✅ | - |**Option 1: Direct install script** (recommended)

    service-name: 'my-service'

    namespace: 'production'| `namespace` | Kubernetes namespace for the service | ✅ | - |```bash

```

| `committer-email` | Email of the person or system triggering the rollout | ❌ | `github-actions@github.com` |# Install globally (requires sudo)

### Advanced Example with Custom Configuration

| `committer-name` | Name of the person or system triggering the rollout | ❌ | `GitHub Actions` |curl -fsSL https://raw.githubusercontent.com/tylerdgenius/s3-secrets-sync/master/install.sh | sudo bash

```yaml

- name: Trigger Custom Rollout| `requester` | Identifier for the requester of the rollout | ❌ | `github-actions` |

  uses: your-org/trigger-repo-event@v1

  with:# Install to custom location

    github-token: ${{ secrets.ROLLOUT_REPO_TOKEN }}

    event-type: 'custom-deployment'## Outputscurl -fsSL https://raw.githubusercontent.com/tylerdgenius/s3-secrets-sync/master/install.sh | bash -s -- --prefix ~/local

    target-repo-owner: 'your-org'

    target-repo-name: 'deployment-automation'```

    service-name: 'backend-api'

    namespace: 'staging'| Output | Description |

    committer-name: ${{ github.actor }}

    committer-email: '${{ github.actor }}@users.noreply.github.com'|--------|-------------|**Option 2: From repository**

    requester: 'ci-pipeline'

```| `success` | Whether the dispatch was successful |```bash



## Repository Dispatch Payload| `response-status` | HTTP response status from the API call |git clone https://github.com/tylerdgenius/s3-secrets-sync.git



The action sends a repository dispatch event with the following payload structure:| `dispatch-id` | Unique ID for this dispatch event |cd s3-secrets-sync



```jsonsudo make install

{

  "event_type": "add-rollout",## Usage

  "client_payload": {

    "namespace": "production",# Or to a custom location

    "requester": "github-actions",

    "service_name": "my-service",### Basic Examplesudo make install PREFIX=/custom/path

    "committer_name": "GitHub Actions",

    "committer_email": "github-actions@github.com",```

    "metadata": {

      "workflow_run_id": 12345,```yaml

      "repository": "your-org/source-repo",

      "commit": "abc123...",- name: Trigger RolloutAfter installation, the `s3-secrets-sync` command will be available system-wide. You can run it from any directory on your system:

      "ref": "refs/heads/main",

      "actor": "username",  uses: your-org/trigger-repo-event@v1

      "timestamp": "2023-09-21T10:30:00.000Z",

      "dispatch_id": "1695292200000-xyz789abc",  with:```bash

      "workflow_run_number": 42

    }    github-token: ${{ secrets.ROLLOUT_REPO_TOKEN }}# Verify installation

  }

}    target-repo-owner: 'your-org's3-secrets-sync --version

```

    target-repo-name: 'rollout-repo'

## Target Repository Setup

    service-name: 'my-service'# Run commands from any location

The target repository should have a workflow that responds to the repository dispatch event:

    namespace: 'production's3-secrets-sync [command] [options]

```yaml

name: Handle Rollout Request``````

on:

  repository_dispatch:

    types: [add-rollout]

### Advanced Example with Custom Configuration## Quick Start

jobs:

  process-rollout:

    runs-on: ubuntu-latest

    steps:```yaml```bash

      - name: Process rollout

        run: |- name: Trigger Custom Rollout# Set credentials once (supports both AWS_ prefixed and non-prefixed variables)

          echo "Service: ${{ github.event.client_payload.service_name }}"

          echo "Namespace: ${{ github.event.client_payload.namespace }}"  uses: your-org/trigger-repo-event@v1export ACCESS_KEY_ID=your_access_key

          echo "Requester: ${{ github.event.client_payload.requester }}"

          echo "Dispatch ID: ${{ github.event.client_payload.metadata.dispatch_id }}"  with:export SECRET_ACCESS_KEY=your_secret_key

```

    github-token: ${{ secrets.ROLLOUT_REPO_TOKEN }}export BUCKET_NAME=your-bucket

## Required Permissions

    event-type: 'custom-deployment'export REGION=us-west-2

The GitHub token used must have the following permissions on the target repository:

- `Contents: Read`    target-repo-owner: 'your-org'export ENV_ENCRYPTION_KEY=your_secure_key

- `Metadata: Read`  

- `Actions: Write` (for repository dispatch)    target-repo-name: 'deployment-automation'



## Error Handling    service-name: 'backend-api'# Encrypt and upload .env in one command



The action will fail gracefully and set outputs accordingly:    namespace: 'staging's3-secrets-sync sync -e production -s api

- On success: `success=true`, `response-status=204`, `dispatch-id=<unique-id>`

- On failure: `success=false`, `response-status=0`, `dispatch-id=""`, and detailed error message    committer-name: ${{ github.actor }}



## License    committer-email: '${{ github.actor }}@users.noreply.github.com'# Later, download and decrypt to .env



MIT    requester: 'ci-pipeline's3-secrets-sync pull -e production -s api

``````



## Repository Dispatch Payload## Command Reference



The action sends a repository dispatch event with the following payload structure:### Core Commands



```json| Command    | Description                           | Example                                      |

{|------------|---------------------------------------|----------------------------------------------|

  "event_type": "add-rollout",| `sync`     | Encrypt .env + upload to S3           | `s3-secrets-sync sync -e dev -s api`         |

  "client_payload": {| `pull`     | Download from S3 + decrypt to .env    | `s3-secrets-sync pull -e dev -s api`         |

    "namespace": "production",| `encrypt`  | Just encrypt .env to .enc file        | `s3-secrets-sync encrypt -e dev -s api`      |

    "requester": "github-actions",| `decrypt`  | Just decrypt .enc file to .env        | `s3-secrets-sync decrypt -e dev -s api`      |

    "service_name": "my-service",| `upload`   | Just upload encrypted file to S3      | `s3-secrets-sync upload -e dev -s api`       |

    "committer_name": "GitHub Actions",| `download` | Just download encrypted file from S3  | `s3-secrets-sync download -e dev -s api`     |

    "committer_email": "github-actions@github.com",

    "metadata": {### Options

      "workflow_run_id": 12345,

      "repository": "your-org/source-repo",| Option                 | Description                                | Default               |

      "commit": "abc123...",|------------------------|--------------------------------------------|-------------------------|

      "ref": "refs/heads/main",| `-e, --env ENV`        | Environment name                           | (required)              |

      "actor": "username",| `-s, --service NAME`   | Service name                               | (required)              |

      "timestamp": "2023-09-21T10:30:00.000Z",| `-t, --type TYPE`      | Service type                               | `api`                   |

      "dispatch_id": "1695292200000-xyz789abc",| `-f, --file PATH`      | Path to .env file                          | `.env`                  |

      "workflow_run_number": 42| `-k, --key KEY`        | Encryption key                             | `ENV_ENCRYPTION_KEY`    |

    }| `-b, --bucket NAME`    | S3 bucket name                             | `BUCKET_NAME`           |

  }| `-r, --region REGION`  | S3 region                                  | `REGION`                |

}| `--access-key ID`      | S3 access key ID                           | `ACCESS_KEY_ID`         |

```| `--secret-key KEY`     | S3 secret access key                       | `SECRET_ACCESS_KEY`     |

| `--endpoint URL`       | Custom S3 endpoint                         | `https://s3.amazonaws.com` |

## Target Repository Setup| `-h, --help`           | Show help                                  |                         |

| `-v, --version`        | Show version                               |                         |

The target repository should have a workflow that responds to the repository dispatch event:

### Environment Variables

```yaml

name: Handle Rollout RequestSupports both prefixed and non-prefixed variables:

on:

  repository_dispatch:| Purpose              | Standard Variable     | AWS-prefixed Alternative    |

    types: [add-rollout]|----------------------|-----------------------|----------------------------|

| Encryption key       | `ENV_ENCRYPTION_KEY`  | -                          |

jobs:| Access key ID        | `ACCESS_KEY_ID`       | `AWS_ACCESS_KEY_ID`        |

  process-rollout:| Secret access key    | `SECRET_ACCESS_KEY`   | `AWS_SECRET_ACCESS_KEY`    |

    runs-on: ubuntu-latest| S3 bucket name       | `BUCKET_NAME`         | `AWS_BUCKET_NAME`          |

    steps:| Region name          | `REGION`              | `AWS_REGION`               |

      - name: Process rollout

        run: |## Example Workflows

          echo "Service: ${{ github.event.client_payload.service_name }}"

          echo "Namespace: ${{ github.event.client_payload.namespace }}"### DevOps: Setup Once, Use Everywhere

          echo "Requester: ${{ github.event.client_payload.requester }}"

          echo "Dispatch ID: ${{ github.event.client_payload.metadata.dispatch_id }}"```bash

```# DevOps: Set up once in CI/CD

export ENV_ENCRYPTION_KEY="team-secret-key"

## Required Permissionsexport ACCESS_KEY_ID="ci-access-key"

export SECRET_ACCESS_KEY="ci-secret-key"

The GitHub token used must have the following permissions on the target repository:export BUCKET_NAME="company-secrets"

- `Contents: Read`

- `Metadata: Read`  # Production deployment

- `Actions: Write` (for repository dispatch)s3-secrets-sync pull -e production -s backend

s3-secrets-sync pull -e production -s frontend

## Error Handling```



The action will fail gracefully and set outputs accordingly:### GitHub Actions: Use in CI/CD Workflows

- On success: `success=true`, `response-status=204`, `dispatch-id=<unique-id>`

- On failure: `success=false`, `response-status=0`, `dispatch-id=""`, and detailed error messageYou can use the included GitHub Action in your workflows:



## License```yaml

- name: Pull environment variables

MIT  uses: tylerdgenius/s3-secrets-sync/.github/actions/s3-secrets-sync@master
  with:
    environment: 'production'
    service_name: 'backend'
    encryption_key: ${{ secrets.ENV_ENCRYPTION_KEY }}
    access_key_id: ${{ secrets.AWS_ACCESS_KEY_ID }}
    secret_access_key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
    bucket_name: ${{ secrets.S3_BUCKET_NAME }}
```

[See full GitHub Action documentation](./.github/actions/s3-secrets-sync/README.md)

### Local Development

```bash
# Direct command use - great for development
s3-secrets-sync encrypt -e dev -s myservice -f .env.local -k mykey
s3-secrets-sync upload -e dev -s myservice -b dev-bucket

# Or use flags instead of environment variables
s3-secrets-sync sync -e staging -f .env \
  --key "secret-key" \
  --access-key "my-key" \
  --secret-key "my-secret" \
  --bucket "my-bucket" \
  --region "us-west-2"
```

## File Details

Stored with this naming pattern:
- JSON: `<service_name>-env-<env>-<service_type>.json`
- Encrypted: `<service_name>-env-<env>-<service_type>.json.enc`
- S3 path: `s3://<bucket>/secrets/<service_name>-env-<env>-<service_type>.json.enc`

## Administration

```bash
# Run tests
./test.sh

# Uninstall
sudo make uninstall
```

## License

ISC License
