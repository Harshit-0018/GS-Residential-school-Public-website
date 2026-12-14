# G.S. Residential School

Public website for G.S. Residential School in Sasaram, Bihar. The build generates static HTML, CSS and JavaScript. Node.js 22 or later is required and the project has no package dependencies.

## Local preview

```sh
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Run `npm test` to build and check page links, anchors, published PDFs, redirects and the admissions form output.

## Deploy on Netlify

1. Import the GitHub repository on Netlify. The included configuration publishes `dist/` using `npm run build`.
2. In **Forms**, enable form detection and redeploy. Confirm that the **admissions** form appears.
3. Under **Forms → Submission notifications**, add the school’s approved recipient. Netlify applies recipient eligibility rules, so use a verified eligible address or have the admissions team monitor submissions in the Netlify dashboard.
4. Send one test enquiry from the hosted site. Check that the confirmation page appears and that the admissions team receives the submission.
5. Point the school domain to the verified deployment when ready. Existing main-page and document links have redirects in the Netlify build.

[Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Notification requirements](https://docs.netlify.com/manage/forms/notifications/)

## Other static hosts

Run `npm run build` and publish the contents of `dist/`. The default build prepares email drafts addressed to the school office. Direct web submissions require Netlify Forms. For another host, configure redirects from the generated `_redirects` file using that host’s routing rules. Old page paths also have static forwarding pages.

The canonical domain defaults to `https://gsresidentialschool.in/`. Set `SITE_URL` to the final HTTPS address if deploying under a different domain or subdirectory.

## Transfer certificates

The current WordPress website delegates transfer certificate searches to its school service provider. For continuity during the domain cutover, ask the provider for the supported lookup URL or keep the old lookup on a separate hostname. Set that HTTPS address as `TRANSFER_CERTIFICATE_URL` and rebuild. Until the URL is configured, the public transfer certificate page routes families to the school office. The repository contains no student records.

## Updating school information

- Edit school details, programme information, photo captions, public documents and older page routes in `src/content.mjs`.
- Edit page copy and layouts in individual modules under `src/pages/`. Routes are registered in `src/pages.mjs`, shared navigation and markup in `src/components.mjs`.
- Replace published files in `assets/documents/` and update their labels when new versions are issued.
- Photos, crest and PDFs originate from the school’s public website. Font licenses are in `assets/fonts/`.
