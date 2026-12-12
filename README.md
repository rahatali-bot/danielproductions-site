# danielproductions.com

The Daniel Productions studio website: plain HTML, CSS and JS, no build step, no trackers.

- `index.html` (home), `privacy.html`, `terms.html` (needed for TikTok and YouTube app approvals)
- `style.css`, `main.js`, `favicon.svg`, `fonts/` (self-hosted, SIL Open Font License), `media/`
- `CNAME` = `danielproductions.com`, ready for GitHub Pages

## Media

Every clip in `media/` is copied from the live clipgleam.com showcase (owner-approved), titles as published there.
Add nothing here that is not already approved.

## Preview locally

    python3 -m http.server 8791

## Before going live

1. Buy `danielproductions.com` (and `.co.uk`) on GoDaddy.
2. Create the GitHub repo, push, enable Pages from `main`.
3. DNS at GoDaddy: `A` records for `@` to 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153; `CNAME` `www` to `<github-user>.github.io`. Point `.co.uk` at the same site (forwarding).
4. **Set up the mailbox `hello@danielproductions.com`** (GoDaddy email, or forwarding to an existing inbox). The site shows this address as text; until the mailbox exists, mail to it bounces.
