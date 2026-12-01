#!/bin/sh
set -eu
cd "$(dirname "$0")"
rm -rf dist
mkdir -p dist
cp index.html dist/index.html
cp -R assets dist/assets
cp _redirects dist/_redirects
echo "Built dist/: $(find dist -type f | wc -l) files"
