#!/bin/bash

# Navigate to the project directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
cd "$SCRIPT_DIR"

# Check if server is already running
if ! lsof -i :3000 > /dev/null; then
    echo "Starting Valen dev server..."
    # Start the server in the background and redirect logs
    npm run dev > dev.log 2>&1 &

    # Wait for the server to be ready
    echo "Waiting for server to be ready on port 3000..."
    max_retries=30
    count=0
    while ! curl -s http://localhost:3000 > /dev/null; do
        sleep 1
        count=$((count + 1))
        if [ $count -ge $max_retries ]; then
            echo "Server failed to start in time."
            exit 1
        fi
    done
fi

# Open the browser with the startup flag
xdg-open "http://localhost:3000/chat/valen-assistant?startup=true"
