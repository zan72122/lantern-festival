#!/usr/bin/env bash
set -eu
cd "$(dirname "$0")"
mkdir -p dist
tmp=$(mktemp -d)
trap 'rm -f "$tmp/bake" "$tmp/light.rgb"; rmdir "$tmp"' EXIT
g++ -O3 -std=c++17 scripts/bake.cpp -o "$tmp/bake"
"$tmp/bake" > "$tmp/light.rgb"
export LIGHTMAP="$tmp/light.rgb"
node --input-type=commonjs <<'JS'
const fs = require('node:fs')
const read = f => fs.readFileSync(f, 'utf8')
const three = read('vendor/three.module.min.js').replace(/export\s*\{([^}]+)\};?\s*$/, (_,body) =>
  'return {' + body.split(',').map(s=>s.trim().split(/\s+as\s+/).reverse().join(':')).join(',')+'}')
if(!three.includes('return {') || three.includes('export{')) throw Error('Unexpected Three module')
const src = ['paint','palace','pier','render','lake','balcony','village','constellation','memory','game'].map(s=>read('src/'+s+'.js')).join('\n')
fs.writeFileSync('dist/index.html',`<!doctype html>
<html lang="ja"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<title>星空プリンセスの魔法キャンドルと空飛ぶランタン祭り</title>
<style>*{margin:0;touch-action:none;-webkit-touch-callout:none;user-select:none;-webkit-user-select:none}html,body{overflow:hidden;background:radial-gradient(circle at 50vw 50vh,#fffacd 0 7px,#ffb845 10px,#e879425e 25px,#17295c 90px) fixed}canvas{display:block;width:100vw;height:100dvh;cursor:pointer}</style>
<body><script>
let errors=0;addEventListener('error',()=>errors++);addEventListener('unhandledrejection',()=>errors++)
</script><script type="module">
const T=(()=>{${three}})();
const bakedRGB=atob('${fs.readFileSync(process.env.LIGHTMAP).toString('base64')}');
${src}
</script></body></html>`)
JS
