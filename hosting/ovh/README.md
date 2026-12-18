# Deploying to OVHcloud Web Hosting (new.esug.org)

Every push to `main` builds the site and uploads it to OVHcloud over SFTP
(`.github/workflows/deploy-ovh.yml`). The AWS deploy (`infra/README.md`) keeps
running next to it.

The native apps read their live data from `new.esug.org`
(`app/services/remote-content.js`), so that address has to stay up for as long
as those app versions are in use. App versions built before 18 December 2026
read it from the CloudFront address.

## Files

- `.htaccess`: page addresses such as `/venue`, caching, and CORS headers for
  the native apps. Does what `infra/cloudfront.tf` does on AWS.
- `apptivegrid-companies.php`: passes on the ApptiveGrid companies list.
- `known_hosts`: the SFTP server's host keys, so the workflow only sends the
  password to that server. Read with `ssh-keyscan` on 2026-12-18.

## One-time setup

1. In the OVHcloud Control Panel, open the hosting plan and look up in the
   Multisite tab which root folder `new.esug.org` uses. It must be a folder of
   its own: in a folder that contains other sites, such as archive.esug.org,
   `.htaccess` would apply to those sites too.
2. In the FTP - SSH tab, look up the SFTP server and user name, and check that
   SFTP is on for that user.
3. In the GitHub repository, go to **Settings → Secrets and variables →
   Actions** and add:

   | Kind     | Name                | Value                                                           |
   | -------- | ------------------- | --------------------------------------------------------------- |
   | Variable | `OVH_SFTP_HOST`     | `ftp.cluster100.hosting.ovh.net`, as written in `known_hosts`   |
   | Variable | `OVH_SFTP_USER`     | the SFTP user name                                              |
   | Secret   | `OVH_SFTP_PASSWORD` | its password                                                    |
   | Variable | `OVH_REMOTE_DIR`    | the root folder of `new.esug.org`, relative to the login folder |

   The workflow is skipped as long as `OVH_REMOTE_DIR` is not set.

4. Run the "Deploy to OVHcloud" workflow from the Actions tab.
5. Turn on SSL for `new.esug.org` in the Control Panel. `.htaccess` sends every
   visitor to HTTPS, so the site needs its certificate.

## Good to know

- The workflow never deletes files on the server, because the plan also holds
  other sites. Old scripts pile up in `assets/`; they are harmless and can be
  deleted by hand.
- "Host key verification failed" means the server's keys changed. Check with
  OVHcloud that this is expected, then update `known_hosts` with
  `ssh-keyscan ftp.cluster100.hosting.ovh.net`.
