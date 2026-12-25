# Publishing MAJIMAK to GitHub Pages

## 1. GitHub URL (already configured for `no-neva`)
[app.js](app.js) points to:

```js
const SITE_CONFIG = {
  repoUrl: "https://github.com/no-neva/majimak",
  releaseUrl: "https://github.com/no-neva/majimak/releases/latest",
  apkReady: true,
};
```

## 2. Create the repo & push the site
1. Create a public GitHub repository named `majimak`.
2. Push this folder:

```bash
cd majimak-pages
git init
git add .
git commit -m "Initial MAJIMAK GitHub Pages site"
git branch -M main
git remote add origin https://github.com/no-neva/majimak.git
git push -u origin main
```

3. On GitHub: **Settings → Pages → Deploy from a branch**, pick `main` and `/ (root)`. Your site goes live at `https://no-neva.github.io/majimak/`.

## 3. Attach the signed APK as a GitHub Release
1. Go to **Releases → Draft a new release**.
2. Create a release (e.g., `MAJIMAK` / tag `latest` or `1.0.0`).
3. Upload `/home/damela/Downloads/majimak-arm64-release-signed.apk` (`11,047,833` bytes) and publish.
4. Paste SHA-256 `28cd527de1efdc73e894c99e782c0c2db02f1f4d401c4103a3126c0b63771dca` into the release notes.

*(Keep `/home/damela/.local/share/kiln/majimak-release.keystore` private — never commit it to GitHub!)*
