## Open a remote repository {#open}

1. [Connect over SSH](ssh.html#auth) and select **Git Graph** in the server tab. Check the username and address in the top right.
2. Enter a project folder such as `/home/train/projects/GeoOPSD` in **Remote path**, or click **Browse** to explore folders over SFTP. Click once to select a folder or twice to enter it. Leave the list unselected to use the current folder.
3. Check **Selected folder** at the bottom. Click **OK** to fill in the path, then **Open repository** to read the history.

![Selecting GeoOPSD under projects puts its full path in the Selected folder field](shot:git-browser)

In **Terminal** or **File transfer**, you can also right-click a remote folder and choose **Open in Git Graph**. The path dropdown remembers the last 10 repository roots per saved server. Temporary connections keep paths for the current session only.

## Read branches and merges {#graph}

Each row represents a commit. Follow the colored lines down to its parents. A double circle marks a merge. Commits appear in topological order, so check timestamps when comparing branches.

![Selecting a commit on feat/amp shows changes to train.py below the sample graph](shot:git-graph)

| Label | Meaning |
|---|---|
| `HEAD → main` | The server working tree has main checked out |
| `origin/main` | A remote-tracking branch recorded on this server. It may lag behind the hosting service |
| `feat/amp` | The branch that introduced mixed precision in this example |
| `v0.4.0` | A tag on the baseline commit |

## Filter branches and search commits {#commits}

Choose a branch from **All branches** to narrow the history. Type part of a commit message, author or hash to find matches on the current page. Press **Enter** or use the up and down arrows beside the search field to search across pages.

Each page holds up to 200 commits. Use the left and right arrows next to the range, or scroll down again at the bottom of the list to load the next page.

## Compare file changes {#diff}

1. Select a commit to open **Commit details**. Click the copy icon beside the short hash to copy the full hash.
2. Choose `train.py` on the left. The right pane shows old and new line numbers, red `-` lines for deletions and green `+` lines for additions. In the example, the training loop introduces `torch.autocast`.
3. Select a merge commit and use **Compare** to switch parents. Comparing with the first parent usually shows what the merge brought into the original branch.

Drag the dividers to resize the graph, file list and diff. Use the arrow on the right to collapse or expand details. The client loads files and diffs on demand and caches the last eight items in memory. Binary files show status only. A comparison can list up to 2,000 changed files. Previews are limited to 192 KiB, 4,000 lines and 2,048 characters per line.

## Refresh and read-only access {#refresh}

**Refresh** rereads Git history already on the SSH server. Selecting a branch only filters the view. The client never runs `fetch`, `pull` or `push` or switches the checked-out branch.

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
