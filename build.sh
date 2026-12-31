#!/bin/bash
set -e

ENTRIES="./lib/PreactDatefield.jsx ./lib/dateParser.js"
ESM_OPTS="--format=esm --splitting --external:preact"
COMMON_OPTS="--bundle --jsx-factory=h --jsx-fragment=Fragment --jsx=automatic --sourcemap"

rm -fr dist lib/*.d.ts

# ESM build (code-split so PreactDatefield and dateParser share a chunk with zero duplication)
esbuild $ENTRIES --outdir=dist $ESM_OPTS $COMMON_OPTS

# Remove CSS sourcemaps (single file, not useful)
rm -f dist/*.css.map
sed -i '/\/\*# sourceMappingURL/d' dist/*.css

# Generate and copy type declarations
tsc
cp lib/*.d.ts dist/
