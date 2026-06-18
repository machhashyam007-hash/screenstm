# Why you may not see the update in GitHub

The latest code changes exist on the local `work` branch in this environment. They will not appear in your GitHub repository until this branch is pushed to a GitHub remote or merged through a pull request.

## Check the branch locally

```bash
git branch --show-current
git log --oneline -5
```

You should see recent commits such as:

```text
f0e6bb2 Add mobile APK build workflow
fa6cc18 Add Android WebView APK wrapper and PWA prototype assets
```

## Push the branch to GitHub

If this repository has a GitHub remote named `origin`, run:

```bash
git push origin work
```

Then open GitHub and create a pull request from the `work` branch into your main branch.

## If no remote is configured

Add your GitHub repository as `origin` first:

```bash
git remote add origin https://github.com/<your-user>/<your-repo>.git
git push -u origin work
```

After pushing, refresh GitHub and switch to the `work` branch if you want to inspect the files before merging.

## If you only see `README.md`

You are probably viewing the original/default branch instead of the branch that contains the generated app files. After the update, the repository should include these top-level entries:

```text
.github/
.gitignore
README.md
REPO_UPDATE_HELP.md
app/
build.gradle
icons/
index.html
manifest.webmanifest
script.js
settings.gradle
styles.css
sw.js
```

To confirm locally, run:

```bash
git ls-tree --name-only HEAD
```

If GitHub still only shows `README.md`, push the `work` branch and switch GitHub's branch dropdown from `main` to `work`. After confirming the files are visible, open a pull request or merge `work` into `main`.

## Where to run these Git commands

Run the Git commands in a terminal inside the project folder on the machine that has the updated files. In this environment, that folder is:

```bash
/workspace/screenstm
```

Typical places you can run them are:

- **Your computer:** open Terminal, Command Prompt, PowerShell, or Git Bash, then `cd` into the cloned `screenstm` folder.
- **GitHub Codespaces:** open the repository in Codespaces and run the commands in the built-in terminal.
- **Android phone:** install Termux or another Git-capable terminal app, clone/open the repository folder, then run the commands there. For most users, GitHub Codespaces is easier than Termux.

Before pushing, confirm you are in the right folder:

```bash
pwd
git status
git branch --show-current
```

If `git status` says `not a git repository`, you are in the wrong folder. `cd` into the folder that contains this repository, then try again.
