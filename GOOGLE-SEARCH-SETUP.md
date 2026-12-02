# Google Search setup

The site is configured for public indexing with an index/follow meta tag, an absolute canonical URL, Organization/WebSite structured data, robots.txt and a root-page sitemap. These make the site eligible for crawling; they cannot guarantee that Google indexes or ranks it.

Once publication succeeds, the current public origin is recorded in `src/content/site.ts` and the deployment record. To finish owner verification:

1. Open https://search.google.com/search-console and sign in to your Google account yourself.
2. Add a **URL-prefix** property for the exact public HTTPS origin.
3. Choose HTML-tag verification and copy the value inside `content="..."` from the `google-site-verification` tag. The application supports it through the `GOOGLE_SITE_VERIFICATION` environment value. Do not send a password or login code.
4. Set that verification value in the Site's runtime environment and redeploy a saved build that includes it; then click Verify in Search Console. HTML-file verification can alternatively use the exact file supplied by Google in `public/` followed by publication.
5. Submit `<public-origin>/sitemap.xml` in Sitemaps.
6. Use URL Inspection on the homepage, test the live URL and choose Request Indexing if eligible.

Google says crawling can take days to weeks. Verification or a sitemap submission does not promise indexing or search position. No Search Console verification or indexing request has been submitted on the owner's behalf in this session.

Primary guidance:
- https://developers.google.com/search/docs/essentials/technical
- https://developers.google.com/search/docs/crawling-indexing/ask-google-to-recrawl
- https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview

An owned custom domain can be connected later. Do not buy or infer a domain, invent a verification token, or change DNS without the owner's instructions.


## Latest status ? 1 December 2026

Ownership was verified successfully in Google Search Console with the HTML-tag method. The public site was redeployed with GOOGLE_SITE_VERIFICATION in Sites runtime environment revision 1; the exact verification tag was confirmed in the live homepage response. Keep this environment value configured for future deployments.

Sitemap submission and the URL Inspection indexing request are still pending: Chrome was minimized during setup, and the computer-control tool could not restore the selected Search Console window. No successful sitemap submission or indexing request is claimed. This status supersedes the earlier statement that ownership verification had not been submitted.
