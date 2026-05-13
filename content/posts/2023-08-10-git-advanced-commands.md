---
title: 'Git Advanced Commands You Should Know'
date: 2023-08-10
tags:
  - Git
  - DevOps
  - Tools
---

Beyond the basics, Git has powerful commands that can improve your workflow.

## Interactive Rebase

Clean up your commit history:

```bash
git rebase -i HEAD~3
```

## Stash Changes

Temporarily save work in progress:

```bash
# Save stash
git stash save "work in progress"

# Apply stash
git stash apply

# List stashes
git stash list
```

## Bisect

Find the commit that introduced a bug:

```bash
git bisect start
git bisect bad
git bisect good v1.0.0
git bisect run npm test
```

## Reflog

Recover lost commits:

```bash
git reflog
git checkout HEAD@{5}
```

## Submodules

Manage nested repositories:

```bash
git submodule add https://github.com/user/repo.git libs/repo
git submodule update --init --recursive
```

Master these commands to become a Git power user!
