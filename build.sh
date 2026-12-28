#!/bin/bash
set -e

ENTRIES="./lib/PreactDatefield.jsx ./lib/dateParser.js"
ESM_OPTS="--format=esm --splitting --external:preact"
CJS_OPTS="--format=cjs --external:react"
COMMON_OPTS="--bundle --jsx-factory=h --jsx-fragment=Fragment --jsx=automatic --sourcemap"

rm -fr dist lib/*.d.ts

# ESM build (code-split so PreactDatefield and dateParser share a chunk with zero duplication)
esbuild $ENTRIES --outdir=dist/esm $ESM_OPTS $COMMON_OPTS

# CJS build (with React externalized for compat)
esbuild $ENTRIES --outdir=dist/cjs $CJS_OPTS $COMMON_OPTS

# Remove CSS sourcemaps (single files, not useful)
rm -f dist/esm/*.css.map dist/cjs/*.css.map
sed -i '/\/\*# sourceMappingURL/d' dist/esm/*.css dist/cjs/*.css

# Generate and copy type declarations
tsc
cp lib/*.d.ts dist/esm/
cp lib/*.d.ts dist/cjs/
