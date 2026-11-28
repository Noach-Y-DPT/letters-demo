#!/bin/sh
# Run before each deploy: sets a new version so open apps show "יש גרסה חדשה".
V=$(date -u +%Y-%m-%d.%H%M)
sed -i "s/const APP_VERSION='[^']*'/const APP_VERSION='$V'/" index.html
printf '{"version":"%s"}\n' "$V" > version.json
echo "$V"
