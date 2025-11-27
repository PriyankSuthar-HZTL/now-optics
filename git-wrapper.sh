#!/bin/bash
# Git wrapper script that uses absolute paths to avoid "Unable to read current working directory" errors
# Usage: ./git-wrapper.sh <git-command> [args...]
# Example: ./git-wrapper.sh push
# Example: ./git-wrapper.sh pull

REPO_PATH="/Users/psuthar/Workspace/Webserver/N/Now Optics/code/now-optics-code/now-optics"

# Change to the repository directory using absolute path
cd "$REPO_PATH" || {
    echo "Error: Could not change to repository directory: $REPO_PATH"
    exit 1
}

# Reset PWD to ensure it's correct
unset PWD
cd .

# Execute git command with all arguments
git "$@"

