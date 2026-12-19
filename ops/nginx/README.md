# Forge cache headers

The production sites currently return a four-hour browser cache lifetime for
static files. These snippets raise cacheable resources to Lighthouse's
recommended minimum without caching the SPA HTML or Statamic API responses.

## Install

Add each snippet to the matching site's Nginx `server` block in Laravel Forge:

- `martingreenwood.com-cache.conf` for `martingreenwood.com`
- `api.martingreenwood.com-cache.conf` for `api.martingreenwood.com`

Validate and reload Nginx:

```sh
sudo nginx -t
sudo service nginx reload
```

Purge the two hostnames from Cloudflare after reloading so responses carrying
the previous four-hour header are replaced immediately.

If Cloudflare still returns `max-age=14400`, set the zone's Browser Cache TTL
to **Respect Existing Headers**. The expected values are:

- `/assets/*` and `/fonts/*` on the SPA: `max-age=31536000`
- `/assets/*` on the Statamic API: `max-age=2592000`
- HTML and API JSON: unchanged

Cookiebot controls its own cache headers and will remain in the third-party
section of the audit.

## Serve pre-rendered pages

Use the frontend site's dist directory as the root. Replace the SPA location /
and any existing error_page 404 directive with the contents of search.conf.
Keep the cache rules and Forge security rules. Validate and reload as above.
Purge cached HTML and test the homepage, /projects, /projects/barons-eden
(301 to /projects/hiddenwell-barons-eden) and an unknown URL (HTTP 404).
The static server only exposes pages in the build. Rebuild after CMS edits.

Each build reads up to 100 published entries per collection from the CMS.
Rebuild after publishing or removing content. To refresh the offline fallback
files in scripts/ run `REFRESH_SEARCH_SNAPSHOT=1 npm run build` with CMS access
and review the JSON changes before committing.

The build generates responsive WebP images from published CMS assets. Keep
Sharp's optional platform dependencies enabled during npm ci. Versioned source
images are cached under node_modules/.cache/cms-images. A failed image download
falls back to the original CMS URL and logs a warning. Serve compressed HTML,
CSS, JavaScript and SVG through Nginx or the CDN.
