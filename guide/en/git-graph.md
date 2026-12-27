## Open a remote repository {#open}

1. [Connect over SSH](ssh.html#auth) and select **Git Graph** in the server tab. Check the selected server tab and connection status.
2. Enter a project folder such as `/home/train/projects/GeoOPSD` in **Remote path**, or click **Browse** to explore folders over SFTP. Click once to select a folder or twice to enter it. Leave the list unselected to use the current folder.
3. Check **Selected folder** at the bottom. Click **OK** to fill in the path, then **Open repository** to read the history.

![Selecting GeoOPSD under projects puts its full path in the Selected folder field](shot:git-browser)

In **Terminal** or **File transfer**, you can also right-click a remote folder and choose **Open in Git Graph**. The path dropdown remembers the last 10 repository roots per saved server. Temporary connections keep paths for the current session only.

## Read branches and merges {#graph}

Each row represents a commit. Follow the colored lines down to its parents. A double circle marks a merge. Commits appear in topological order, so check timestamps when comparing branches.

![The graph marks main, feature and the v1 tag. The bottom pane shows the selected commit](shot:git-graph)

| Label | Meaning |
|---|---|
| `HEAD → main` | The server working tree has main checked out |
| `origin/main` | A remote-tracking branch recorded on this server. It may lag behind the hosting service |
| `feature` | A local branch for work in progress |
| `v1` | A tag that identifies an earlier revision |

## Filter branches and search commits {#commits}

Choose a branch from **All branches** to narrow the history. Type part of a commit message, author or hash to find matches on the current page. Press **Enter** or use the up and down arrows beside the search field to search across pages.

Each page holds up to 200 commits. Use the left and right arrows next to the range, or scroll down again at the bottom of the list to load the next page.

## Compare file changes {#diff}

1. Select a commit to open **Commit details**. Click the copy icon beside the short hash to copy the full hash.
2. Select a file on the left. The diff shows both sets of line numbers. Red `-` lines were removed and green `+` lines were added.
3. Select a merge commit and use **Compare** to switch parents. Comparing with the first parent usually shows what the merge brought into the original branch.

Drag the dividers to resize the graph, file list and diff. Use the arrow on the right to collapse or expand details. The client loads files and diffs on demand and caches the last eight items in memory. Binary files show status only. A comparison can list up to 2,000 changed files. Previews are limited to 192 KiB, 4,000 lines and 2,048 characters per line.

## Commit changes in the working tree {#write}

Every repository opens in **Read-only** mode. You can inspect commits, diffs, local changes and references. To edit the working copy on the SSH server, check the host and full directory, turn off **Read-only**, then allow changes. Only do this for repositories you trust. Git may run their hooks.

1. Open **Working tree** in the bottom panel. Select a file to see the staged or unstaged diff. **Stage** adds changes to the next commit. **Unstage** takes them out. Both keep your edits on disk.
2. Type a commit message and click **Commit**. Check the branch and staged files in the confirmation. A commit updates the repository on the server. Use **Push** separately to publish it.
3. Check the result. If another user changed the same working copy, refresh and read the new diff before retrying. Restoring changes can discard unstaged edits.

![Choose a staged or unstaged file to review its diff before committing](shot:git-stage)

## Branches, tags and synchronization {#refs}

Select a target in **Branches / tags**. Switching branches changes files that a running experiment may use. Commit or stash edits before switching.

| Goal | Actions |
|---|---|
| Manage branches | Create, switch, rename, merge into the current branch or delete a merged branch |
| Mark a revision | Create or delete a local tag. Cherry-pick and revert apply changes to the current branch |
| Set work aside | Stash changes. Apply keeps the stash and a successful pop removes it |
| Synchronize | Choose a remote. Fetch updates refs, pull requires a fast-forward and push targets the same branch name. There is no force push button |

![The lower panel lists local branches and tags. Sync actions are disabled because this example has no remote](shot:git-refs)

For merge, cherry-pick or revert conflicts, check `git status` in the terminal before resolving or aborting the operation. Git uses the server's credentials for network commands. [Local network access](#network) only checks public branches.

## Use a terminal in the repository {#terminal}

After allowing changes, open **Terminal** in the bottom panel. On desktop a dedicated SSH terminal starts at the repository root. Type `git sta` and press **Tab** to complete a command. After `git add src/`, use **Tab** to complete paths. Use the panel size control for a larger terminal, or switch back to commit details. Finish foreground work before turning read-only back on. Doing so closes this terminal.

Read-only applies to Git Graph. It does not control the separate **Terminal** page, other SSH sessions or completed changes. On mobile, check the existing terminal for active tasks before sending the prefilled command to change directory.

## Watch commits and pushes {#watch}

Open a repository and click **Watch**. Choose a local branch or all local branches, enable **Local commit**, **Push succeeded**, or both, then click **Start watching**. Checks run every 30 seconds by default. The range is 5 to 3600 seconds. The first check establishes a baseline.

![Select a branch, check interval and events or stop an active watch](shot:git-watch)

Local refers to the checkout on the SSH server. A commit followed by a successful push can generate two messages. Use the bell while the window is open. When minimized to the tray, the app sends a system notification. **Refresh** updates the graph and clears the new event count on the watch button. Inbox read status is independent.

![Separate notifications for a commit and a push](shot:git-events)

- Watches continue across tabs. They pause offline, resume from the last successful check and end when you quit. Use **Settings → Preferences → Git activity** to stop a watch or set defaults for new watches.
- Each check reads up to 256 recent reflog entries. Pushes require an `update by push` entry for a remote-tracking ref. Branch switches, failed pushes and pushes with no changes produce no success event. Direct URL pushes, missing reflogs and high activity can leave gaps. A push elsewhere on GitHub does not update the server’s reflog automatically.

## Check GitHub and allow local access {#network}

Browsing history and watching a repository work without contacting GitHub. For recognized github.com origins, click **Check GitHub** to read public branch tips over HTTPS from the SSH server. Click the status for details and the time of the last check.

![Local access requires confirmation for the current repository](shot:git-access)

| Status | What you can do |
|---|---|
| Server direct | Check the number of public branches and whether the checked-out branch matches GitHub. |
| Server unreachable | After a network error or timeout, choose **Use local network** or **Cancel**. Existing history stays available. Click the status to reconsider. If minimized, return to the repository to confirm. |
| Local network | Your computer queries public branches for this repository only. SSH credentials remain private. Terminal commands are unaffected. Click to retry direct access or stop local access. |
| Check failed | Check the origin, public read permissions and certificate. Certificate or authorization failures do not trigger local fallback. |

Once enabled, **Refresh** repeats the check. The client tries the server first by default. Permission ends when you change repositories, restore direct connectivity or disconnect SSH. Adjust timeouts, attempts, prompts and automatic return or revoke access under **Settings → Preferences → GitHub access**.

![GitHub connection options and permission controls](shot:git-network)

## Refresh and read-only access {#refresh}

**Refresh** reads the history already present on the server. Filtering branches only changes the view. Fetch, pull, push and checkout require explicit actions after you disable read-only. Check the permission again if you switch repositories or reconnect.

The graph omits uncommitted changes. To see training curves, select an event directory separately in [TensorBoard](tensorboard.html#launch).

## Troubleshoot a repository {#errors}

| Message or symptom | What to check |
|---|---|
| Path not found | Verify the server, spelling and case of the remote folder. Use **Browse** to select it again |
| Git repository not found | The folder exists. Choose a project root containing `.git`. If the app finds a parent repository, verify the path and click **Open parent repository** |
| Browse fails | Check SFTP access for this account. If you know the path, enter it manually and click **Open repository** |
| Git missing or query failed | Confirm that SSH is online and the remote account can run `git` and `python3` and read the repository |
| This repository has no commits yet | The repository opened successfully. Refresh after its first commit |
| Repository references changed | Click **Refresh** and select the branch and commit again |

Run these read-only checks in the server’s **Terminal**, substituting your project folder. The last command prints the repository root that contains the folder.

```bash
git --version
python3 --version
git -C /home/train/projects/GeoOPSD rev-parse --show-toplevel
```
