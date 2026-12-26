#!/bin/zsh
set -e
root="${0:A:h:h}"
target="${1:-$HOME/Desktop}"
python="$(command -v python3)"
work="$(mktemp -d)"
iconset="$work/icon.iconset"
mkdir "$iconset"
for size in 16 32 128 256; do
  sips -z $size $size "$root/app/icons/icon-512.png" --out "$iconset/icon_${size}x${size}.png" >/dev/null
  sips -z $((size * 2)) $((size * 2)) "$root/app/icons/icon-512.png" --out "$iconset/icon_${size}x${size}@2x.png" >/dev/null
done
iconutil -c icns "$iconset" -o "$work/icon.icns"

make_app() {
  local app="$target/$1.app" id="$2" shell_command="$3"
  if [[ -e "$app" ]] && [[ "$(defaults read "$app/Contents/Info" CFBundleIdentifier 2>/dev/null)" != "$id" ]]; then
    echo "$app exists and is not from this project, skipped" >&2
    return 1
  fi
  rm -rf "$app"
  osacompile -o "$app" -e "on run" -e "do shell script \"$shell_command\"" -e "end run"
  cp "$work/icon.icns" "$app/Contents/Resources/applet.icns"
  rm -f "$app/Contents/Resources/Assets.car"
  plutil -remove CFBundleIconName "$app/Contents/Info.plist" 2>/dev/null || true
  plutil -replace CFBundleIdentifier -string "$id" "$app/Contents/Info.plist"
  codesign --force --sign - "$app" 2>/dev/null
  touch "$app"
  echo "$app"
}

make_app "Databricks Trainer" "local.databricks-trainer.app" "TRAINER_PYTHON='$python' '$root/tools/open_app.sh'"
make_app "Interview Coach" "local.databricks-trainer.coach" "open -a iTerm '$root/coach.command' || open '$root/coach.command'"
rm -rf "$work"
