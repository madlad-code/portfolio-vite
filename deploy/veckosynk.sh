#!/usr/bin/env bash
# Startar en ny Netlify-build så att GitHub-datan (repon + aktivitetsgraf)
# hämtas på nytt. Sajten hämtar datan bara vid build (prebuild), och Netlify
# bygger annars bara vid push — utan detta fryser grafen vid senaste pushen.
#
# Hook-URL:en är en hemlighet (vem som helst med den kan trigga builds) och
# ligger därför utanför repot: ~/.config/portfolio-vite/build-hook-url (chmod 600).
# Skapa ny vid behov: Netlify → Site configuration → Build hooks.
set -euo pipefail

HOOK_FILE="${HOOK_FILE:-$HOME/.config/portfolio-vite/build-hook-url}"
url="$(tr -d '[:space:]' < "$HOOK_FILE")"

curl --fail --silent --show-error --retry 5 --retry-delay 30 --retry-all-errors \
  -X POST -d '{}' "${url}?trigger_title=veckosynk+$(date +%F)" >/dev/null
echo "Netlify-build startad $(date -Is)"
