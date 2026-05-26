#!/bin/bash

# Get the directory where the script is located
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Update the .desktop file with the correct path
sed -i "s|\$(pwd)|$SCRIPT_DIR|g" "$SCRIPT_DIR/valen-assistant.desktop"

# Ensure start script is executable
chmod +x "$SCRIPT_DIR/start-assistant.sh"

# Create autostart directory if it doesn't exist
mkdir -p ~/.config/autostart

# Copy the .desktop file to the autostart directory
cp "$SCRIPT_DIR/valen-assistant.desktop" ~/.config/autostart/

# Make the .desktop file executable
chmod +x ~/.config/autostart/valen-assistant.desktop

echo "Valen Assistant has been added to your Linux autostart."
echo "It will launch the development server on port 3000 when you log in."
echo "Make sure your GROQ_API_KEY is set in your environment or .env file."
