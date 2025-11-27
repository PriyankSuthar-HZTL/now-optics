# Git Directory Fix - Solutions for "Unable to read current working directory" Error

This error occurred because the directory was renamed from "now optics" to "now-optics-code", causing Git to have issues reading the current working directory when the shell's PWD variable points to the old path.

## Quick Fix (Recommended)

If you encounter the error, simply run:

```bash
cd "/Users/psuthar/Workspace/Webserver/N/Now Optics/code/now-optics-code/now-optics"
unset PWD
cd .
```

Then your git commands should work normally.

## Solution 1: Use Git Safe Alias (Easiest)

A Git alias has been configured that automatically fixes the directory issue. Use it like this:

```bash
git safe push
git safe pull
git safe status
git safe <any-git-command>
```

This alias will:
1. Navigate to the correct directory using absolute path
2. Reset the PWD variable
3. Execute your git command

## Solution 2: Use the Wrapper Script

A wrapper script `git-wrapper.sh` has been created. You can use it like:

```bash
./git-wrapper.sh push
./git-wrapper.sh pull
./git-wrapper.sh status
```

## Solution 3: Use Git -C Flag

Always use the absolute path with git:

```bash
git -C "/Users/psuthar/Workspace/Webserver/N/Now Optics/code/now-optics-code/now-optics" push
git -C "/Users/psuthar/Workspace/Webserver/N/Now Optics/code/now-optics-code/now-optics" pull
```

## What Was Fixed

1. ✅ Removed stale upstream branch configuration
2. ✅ Created `git safe` alias for easy access
3. ✅ Created `git-wrapper.sh` script as backup solution
4. ✅ Verified Git configuration is clean

## Prevention

To avoid this issue in the future:
- Always use absolute paths when directories are renamed
- Close and reopen terminal sessions after directory renames
- Use the `git safe` alias for all git operations in this repository

