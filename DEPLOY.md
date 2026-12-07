# Deploying to https://kalakary.com/gmptech/

The site is plain static HTML/CSS/JS with hash routing (`#/products`), all asset paths are relative, so it works in the `/gmptech/` subfolder without changes. Nothing needs to be built.

## One-time setup

1. **cPanel → File Manager**: create the folder `public_html/gmptech`.
2. **cPanel → FTP Accounts**: create an FTP account (e.g. `deploy@kalakary.com`) with its directory set to `public_html/gmptech` (recommended), or to the home directory.
   - If you set the account directory to `public_html/gmptech`, edit `server-dir` in `.github/workflows/deploy.yml` to `./`.
   - Otherwise leave it as `public_html/gmptech/`.
3. **GitHub repo → Settings → Secrets and variables → Actions → New repository secret**:
   - `FTP_SERVER`: the FTP host (cPanel shows it, usually `ftp.kalakary.com` or the server IP)
   - `FTP_USERNAME`: the FTP account name
   - `FTP_PASSWORD`: its password
4. Push to GitHub on the `main` branch:

   ```
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/<you>/<repo>.git
   git push -u origin main
   ```

Every push to `main` deploys automatically (Actions tab shows progress). You can also run it manually via "Run workflow".

## Alternative: cPanel Git Version Control (no Actions)

cPanel → **Git™ Version Control** → Create → clone URL of the repo, repository path e.g. `/home/<user>/repositories/gmptech`. Then add a `.cpanel.yml` in the repo root:

```yaml
---
deployment:
  tasks:
    - export DEPLOYPATH=/home/<cpanel-user>/public_html/gmptech/
    - /bin/cp -R index.html .htaccess css js assets $DEPLOYPATH
```

and use "Deploy HEAD Commit" after pulling.

## Notes

- If FTP fails with a TLS/connection error, try `protocol: ftps` in the workflow.
- The `.htaccess` disables directory listing, enables gzip and short caching (CSS/JS are not fingerprinted, so a hard refresh may be needed right after deploy).
- Fonts and (currently) the photos load from Google Fonts / gmptech.net. To self-host the images, run `node scripts/download-images.mjs`, then commit `assets/img`.
- If you later move the site to the domain root, update the canonical/`og:url` in `index.html`.
