# Forge maintenance

The forge user's crontab runs the jobs in maintenance.cron. The runner and health.py live in ~/.mg-maintenance (mode 700) outside the web root. Copy changes to those two files there when updating the monitor. Preserve other crontab entries.

- Every five minutes, fetch the public homepage and check the app container.
- Mondays at 04:17 server time, check the sitemap against published CMS entries, canonical URLs, internal links and images visible in the returned HTML.
- Every ten minutes after the first successful deployment, compare the published project and insight data with the last release. Changes trigger a fresh build. The checks reject empty or truncated collections. Add pagination before either collection exceeds 100 entries.

Read ~/.mg-maintenance/{uptime,weekly,content}.log and the corresponding .last-failure files. Exit 0 means success. There is no outbound alerting. These checks run on the web server and cannot report an outage of the server itself.

## First release

1. Replace the entire inline Forge deployment script with [forge-deploy.sh](forge-deploy.sh) before pushing if quick deploy is enabled. The launcher refuses the old release. Commit and push deploy.sh, ops, scripts and the frontend changes together. The launcher loads the incoming script before updating the checkout and the script fast-forwards under the same lock as content jobs.
2. Apply the frontend routing changes documented in nginx/README.md with the first pre-rendered release. Verify a direct article request and a missing page.
3. Run the following as forge and inspect the log.
   ```sh
   bash ~/.mg-maintenance/maintenance.sh weekly
   cat ~/.mg-maintenance/weekly.log
   ```

The deployment lock serialises builds. Each build uses a clean archive of the checked-out revision and site environment files. Only a successful test, build and unchanged CMS digest allow the Linux directory swap. The previous dist is kept at ~/.mg-maintenance/previous. Content jobs never pull Git changes.

To pause content updates, move ~/.mg-maintenance/revision aside. To roll back after pausing and waiting for any active deployment, run from the site checkout as forge, with no concurrent deployments.

```sh
flock ~/.mg-maintenance/build.lock python3 ops/promote.py ~/.mg-maintenance/previous dist
```

The next successful full deployment re-enables synchronisation.
