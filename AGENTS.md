# AGENTS.md

Rules for AI agents (and humans) working in this repository.
Repository: https://github.com/tambetholmberg/arvamismang

## 1. All work starts from an issue

- No change is made without a GitHub issue. If there is no issue yet, create one before writing any code.
- One issue covers one user story or one bug. Split larger work into several issues.
- Every issue must have an **Acceptance criteria** section. It is a list of conditions that can be checked:

  ```markdown
  ## Acceptance criteria
  - [ ] When the player enters a number outside the range, an error message is shown and the guess is not counted.
  - [ ] The leaderboard shows at most the top 10 results.
  ```

- Each criterion must be checkable with a yes or no. Do not use judgements like "works well".
- Work is done only when every criterion is met and has been checked.

## 2. Titles in Connextra format

Issue titles use the Connextra format:

> **As a `<role>`, I want `<goal>`, so that `<benefit>`.**

Example: *As a player, I want to see my previous results, so that I can track my progress.*

### Bug reports

A bug title also uses the Connextra format. It states what the user needs, which is what is currently broken:

> **As a player, I want an invalid input not to use up a guess, so that the game is fair.**

A bug description always includes:

```markdown
## Steps to reproduce
1. ...
## Expected result
...
## Actual result
...
## Acceptance criteria
- [ ] ...
```

Add the `bug` label. For a new feature, add the `enhancement` label.

## 3. Check for duplicates before creating an issue

- Before creating a new issue, search both open and closed issues using several keywords:

  ```powershell
  gh issue list --state all --search "leaderboard"
  ```

- If an issue on the same topic already exists, do not create a new one. Add a comment to the existing issue, or reopen it if it is closed.
- If you find a partial overlap, reference the older issue in the new one (`Related: #12`).

## 4. A separate working branch for each issue

- Never commit directly to `main`.
- For each issue, create a branch from `main`. The branch name contains the issue number and a short description:

  ```powershell
  git switch main
  git pull
  git switch -c 12-leaderboard-limit
  ```

- You may make several intermediate commits on the working branch.
- A branch contains only changes for its own issue.

## 5. Finishing after confirmation

When the work is done, show the user the changes. Then **wait for explicit confirmation**. Nothing is merged into `main` without it.

After confirmation, do these steps in order:

1. **Merge the changes into `main` as a single commit** (squash):

   ```powershell
   git switch main
   git pull
   git merge --squash 12-leaderboard-limit
   git commit -m "Show at most the top 10 results on the leaderboard (#12)"
   ```

   The commit message is a short summary of the change, ending with the issue number.

2. **Push:**

   ```powershell
   git push
   ```

3. **Close the issue** with a comment referencing the commit:

   ```powershell
   gh issue close 12 --comment "Done in commit <hash>."
   ```

4. **Delete the working branch**, both locally and on GitHub if it was pushed:

   ```powershell
   git branch -D 12-leaderboard-limit
   ```

   ```powershell
   git push origin --delete 12-leaderboard-limit
   ```

   After a squash merge you must use `-D`, because git does not see the branch as merged.

## Other

- `edetabel.json` contains player data. It is in `.gitignore` and must never be committed.
