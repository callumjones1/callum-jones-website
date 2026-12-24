#!/bin/bash
# Sets up a daily Google Scholar citation update on this Mac. Double-click it once in Finder.
# To turn it off again:  bash scripts/setup-daily-citations.command remove
#
# It runs at 9am, with a second try at 2pm and at login, and stops for the day once Scholar has
# answered. If the Mac is asleep at those times, it runs when the Mac wakes. New counts are pushed
# to GitHub, which publishes them. It works in its own copy of the site, never in this folder.
set -euo pipefail

LABEL="com.callumdjones.citations"
DIR="$HOME/Library/Application Support/callumdjones-citations"
PLIST="$HOME/Library/LaunchAgents/$LABEL.plist"
REPO="https://github.com/callumjones1/callum-jones-website.git"
NODE_VERSION="v20.20.2"
SHA_arm64="466e05f3477c20dfb723054dfebffe55bc74660ee77f612166fca121dacb65b6"
SHA_x64="8be6f5e4bb128c82774f8a0b8d7a1cc1365a7977d9657cece0ca647b3fe04e61"
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
export GIT_TERMINAL_PROMPT=0

stop() { echo; echo "NOT SET UP: $1"; exit 1; }

launchctl bootout "gui/$(id -u)/$LABEL" 2>/dev/null || true
if [ "${1:-}" = "remove" ]; then
  rm -f "$PLIST"
  echo "Daily citation updates are off. Its files are still in: $DIR"
  exit 0
fi

mkdir -p "$DIR" "$HOME/Library/LaunchAgents"

echo "1/4  Getting a private copy of Node (about 40 MB)..."
case "$(uname -m)" in arm64) ARCH=arm64; SHA="$SHA_arm64" ;; *) ARCH=x64; SHA="$SHA_x64" ;; esac
NODE="node-$NODE_VERSION-darwin-$ARCH"
if [ ! -x "$DIR/$NODE/bin/node" ]; then
  curl -fsSL "https://nodejs.org/dist/$NODE_VERSION/$NODE.tar.gz" -o "$DIR/node.tar.gz" || stop "could not download Node."
  echo "$SHA  $DIR/node.tar.gz" | shasum -a 256 -c - >/dev/null || stop "the Node download did not match its checksum."
  tar -xzf "$DIR/node.tar.gz" -C "$DIR"
  rm -f "$DIR/node.tar.gz"
fi

echo "2/4  Getting a copy of the site..."
[ -d "$DIR/site/.git" ] || git clone -q --depth 1 --branch main "$REPO" "$DIR/site" || stop "could not copy the site from GitHub."

echo "3/4  Checking this Mac can publish to GitHub..."
git -C "$DIR/site" fetch -q --depth 1 origin main || stop "could not reach GitHub."
git -C "$DIR/site" reset -q --hard origin/main
git -C "$DIR/site" push -q --dry-run origin HEAD:main || stop "GitHub did not accept this Mac's login. Push once from this Mac, then try again."

cat > "$DIR/run.sh" <<RUN
#!/bin/bash
# Written by scripts/setup-daily-citations.command. Run by launchd.
export PATH="$DIR/$NODE/bin:$PATH"
export GIT_TERMINAL_PROMPT=0
RUN
cat >> "$DIR/run.sh" <<'RUN'
cd "$(dirname "$0")" || exit 1
today=$(date +%F)
[ "$(cat last-success 2>/dev/null)" = "$today" ] && exit 0
{
  echo "--- $(date '+%F %T')"
  cd site &&
  git fetch -q --depth 1 origin main &&
  git reset -q --hard origin/main &&
  result=$(node scripts/update-citations.mjs 2>&1) || { echo "FAILED: ${result:-could not get the latest site}"; exit 1; }
  echo "$result" | tail -n 1
  case "$result" in *"not updated"*) exit 1 ;; esac
  if ! git diff --quiet data/citations.json; then
    git -c user.name=callumjones1 -c user.email=callumjones1@users.noreply.github.com commit -q -m "Update citation counts" data/citations.json &&
    git push -q origin HEAD:main || { echo "FAILED: could not publish"; exit 1; }
    echo "Published new counts"
  fi
  echo "$today" > ../last-success
} >> log.txt 2>&1
RUN
chmod +x "$DIR/run.sh"

cat > "$PLIST" <<XML
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0">
<dict>
  <key>Label</key><string>$LABEL</string>
  <key>ProgramArguments</key><array><string>/bin/bash</string><string>$DIR/run.sh</string></array>
  <key>RunAtLoad</key><true/>
  <key>StartCalendarInterval</key>
  <array>
    <dict><key>Hour</key><integer>9</integer><key>Minute</key><integer>0</integer></dict>
    <dict><key>Hour</key><integer>14</integer><key>Minute</key><integer>0</integer></dict>
  </array>
</dict>
</plist>
XML

echo "4/4  Turning it on and doing the first update..."
rm -f "$DIR/last-success"
launchctl bootstrap "gui/$(id -u)" "$PLIST" || stop "macOS would not schedule it."
for _ in $(seq 1 45); do [ -f "$DIR/last-success" ] && break; sleep 1; done

echo
if [ -f "$DIR/last-success" ]; then
  echo "DONE. Citations will now update every day on this Mac."
else
  echo "It is scheduled, but the first update has not worked yet. It will try again by itself."
fi
echo "Latest from the log ($DIR/log.txt):"
tail -n 4 "$DIR/log.txt" 2>/dev/null || true
