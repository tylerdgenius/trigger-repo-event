import * as core from "@actions/core";
import * as github from "@actions/github";

async function run() {
  try {
    // Get inputs
    const token = core.getInput("github-token", { required: true });
    const eventType = core.getInput("event-type") || "add-rollout";
    const targetRepoOwner = core.getInput("target-repo-owner", {
      required: true,
    });
    const targetRepoName = core.getInput("target-repo-name", {
      required: true,
    });
    const serviceName = core.getInput("service-name", { required: true });
    const namespace = core.getInput("namespace", { required: true });
    const committerName = core.getInput("committer-name") || "GitHub Actions";
    const committerEmail =
      core.getInput("committer-email") || "github-actions@github.com";
    const requester = core.getInput("requester") || "github-actions";
    const sha = core.getInput("commit-sha") || github.context.sha;

    if (!targetRepoOwner || !targetRepoName) {
      core.setFailed(
        "target-repo-owner and target-repo-name inputs are required."
      );
      return;
    }

    if (!serviceName) {
      core.setFailed("service-name input is required.");
      return;
    }

    if (!namespace) {
      core.setFailed("namespace input is required.");
      return;
    }

    if (!token) {
      core.setFailed("GitHub token is required.");
      return;
    }

    const dispatchId = `${Date.now()}-${Math.random()
      .toString(36)
      .substr(2, 9)}`;

    const clientPayload = {
      namespace,
      requester,
      service_name: serviceName,
      committer_name: committerName,
      committer_email: committerEmail,
      metadata: {
        workflow_run_id: github.context.runId,
        repository: github.context.repo.full_name,
        commit: sha,
        ref: github.context.ref,
        actor: github.context.actor,
        timestamp: new Date().toISOString(),
        dispatch_id: dispatchId,
        workflow_run_number: github.context.runNumber,
      },
    };

    const octokit = github.getOctokit(token);

    const response = await octokit.rest.repos.createDispatchEvent({
      owner: targetRepoOwner,
      repo: targetRepoName,
      event_type: eventType,
      client_payload: clientPayload,
    });

    core.setOutput("success", "true");
    core.setOutput("response-status", response.status.toString());
    core.setOutput("dispatch-id", dispatchId);

    core.info(
      `✅ Triggered rollout workflow (${eventType}) - Dispatch ID: ${dispatchId}`
    );
  } catch (error) {
    core.setFailed(`Failed to trigger rollout workflow: ${error.message}`);
    core.setOutput("success", "false");
    core.setOutput("response-status", "0");
    core.setOutput("dispatch-id", "");
  }
}

run();
