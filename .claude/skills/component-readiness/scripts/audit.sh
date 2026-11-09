#!/usr/bin/env bash
# Static scan for objectively checkable checklist items. Evidence only, not a verdict.
# Usage: audit.sh <component-folder|all>
set -u
ROOT="$(git rev-parse --show-toplevel 2>/dev/null || pwd)"
LIB="$ROOT/projects/uilib/src/lib"
TARGET="${1:-all}"

if [ "$TARGET" = "all" ]; then
  DIRS=$(find "$LIB" -mindepth 1 -maxdepth 1 -type d | sort)
else
  DIRS="$LIB/$TARGET"
  [ -d "$DIRS" ] || { echo "No such component folder: $TARGET"; exit 1; }
fi

count() { grep -Ehc${GI:-} "$1" "${@:2}" 2>/dev/null | awk '{s+=$1} END {print s+0}'; }

for D in $DIRS; do
  NAME=$(basename "$D")
  TS=$(find "$D" -name "*.component.ts")
  ST=$(find "$D" -name "*.stories.ts")
  CSS=$(find "$D" \( -name "*.scss" -o -name "*.css" \))
  ALL="$TS $CSS"
  echo "=== $NAME ==="
  [ -z "$TS" ] && { echo "  (no component file)"; continue; }

  n() { printf "  %-34s %s\n" "$1" "$2"; }

  # Tokens / theming (sec 4)
  n "hex/rgb colors in styles"       "$(count '#[0-9a-fA-F]{3,8}\b|rgba?\(' $CSS)"
  n "px font-size/spacing in styles" "$(count '(font-size|padding|margin|gap|border-radius):[^;]*[0-9]px' $CSS)"
  n "z-index literals"               "$(count 'z-index:[ ]*[0-9]' $CSS)"
  n "var(--) token usage"            "$(count 'var\(--' $CSS)"
  # RTL / i18n (sec 5)
  n "physical left/right props"      "$(count '(margin|padding|border)-(left|right)|text-align:[ ]*(left|right)|(^|[ {;])(left|right):' $CSS)"
  n "hard-coded text in templates"   "$(count '>[A-Za-z][A-Za-z ,.!?]{2,}<' $TS)"
  # Performance (sec 6)
  n "OnPush"                         "$(count 'ChangeDetectionStrategy.OnPush' $TS)"
  n "*ngFor without trackBy"         "$(grep -h '\*ngFor' $TS 2>/dev/null | grep -vc trackBy)"
  n "subscribe( calls"               "$(count '\.subscribe\(' $TS)"
  n "takeUntilDestroyed/DestroyRef"  "$(count 'takeUntilDestroyed|DestroyRef|ngOnDestroy' $TS)"
  n "unguarded window/document"      "$(count '\b(window|document)\.' $TS)"
  n ": any / <any>"                  "$(count ':[ ]*any\b|<any>' $TS)"
  # Accessibility (sec 1)
  n "aria-*/role usage"              "$(count 'aria-|\[attr\.aria|role=' $TS)"
  n "(click) on div/span"            "$(count '<(div|span)[^>]*\(click\)' $TS)"
  n "innerHTML bindings"             "$(count 'innerHTML' $TS)"
  n "outline:none/0 (focus loss)"    "$(count 'outline:[ ]*(none|0)' $CSS)"
  n ":focus-visible styles"          "$(count 'focus-visible' $CSS)"
  n "prefers-reduced-motion"         "$(count 'prefers-reduced-motion' $CSS)"
  n "forced-colors"                  "$(count 'forced-colors' $CSS)"
  n "animation/transition used"      "$(count 'animation:|transition:|@keyframes' $CSS)"
  # Responsive (sec 2)
  n "@container / @media"            "$(count '@container|@media' $CSS)"
  n "fixed width/height px"          "$(count '(^|[ ;{])(width|height):[ ]*[0-9]+px' $CSS)"
  # Stories / docs / tests (sec 8, 9)
  if [ -z "$ST" ]; then n "stories file" "MISSING"; else
    n "stories exports"              "$(count '^export const' $ST)"
    n "autodocs tag"                 "$(count "autodocs" $ST)"
    n "play functions"               "$(count 'play:' $ST)"
    n "dark/rtl/narrow stories"      "$(GI=i count 'dark|rtl|narrow|mobile|viewport' $ST)"
    n "a11y parameters"              "$(count 'a11y' $ST)"
    n "figma link"                   "$(GI=i count 'figma' $ST)"
    n "status tag (alpha/beta/...)"  "$(GI=i count 'alpha|beta|stable|deprecated' $ST)"
  fi
  SPEC=$(find "$D" -name "*.spec.ts" | wc -l | tr -d ' ')
  n "spec files"                     "$SPEC"
done
