# super productivity browser extension
Allows communication with jira and idle time tracking for super productivity inside the browser (Chrome/Chromium and Firefox).

Link to chrome web store: https://chrome.google.com/webstore/detail/super-productivity/ljkbjodfmekklcoibdnhahlaalhihmlb

## Building
Both packages are built from the same source; only the manifest differs (`src/manifest.json` is shared, `src/manifest.<target>.json` holds browser specific overrides).

```
npm install
npm run build:chrome   # build/chrome + sp-ext-chrome.zip
npm run build:firefox  # build/firefox + sp-ext-firefox.zip
npm run build          # both
```

For Firefox, test via `about:debugging` > "Load Temporary Add-on" and pick `build/firefox/manifest.json`.
