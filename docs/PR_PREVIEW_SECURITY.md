# PR preview security

The PR preview build runs with a read-only token, no Cloudflare secrets, and no persisted checkout credentials. It runs the Chromium checks against the local build and uploads the phone layout screenshots before deployment. A default-branch workflow validates the source run, repository, open PR, current head SHA, and named artifact before deploying static files on a fresh runner. Artifact code, npm settings, and Wrangler configuration are never executed by the deployment job. The selective MT wrapper, where required, comes from the immutable trusted workflow revision.

After deployment, a separate runner with read-only repository access and no Cloudflare credentials checks the public preview URL for HTTP 200. A trusted job reports that HTTP result on the PR commit as `PR preview browser tests`. This status does not verify browser interactions on the deployed site. Preview configuration changes take effect after merge into the default branch. Cleanup uses the trusted base workflow and never checks out PR content. Cloudflare secrets must remain scoped to the least privileges required; repository writers can change workflows, so this separation does not replace branch protection or review.

No Codex Security scan or paid scanning workflow is introduced.
