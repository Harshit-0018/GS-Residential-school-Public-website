# G.S. Residential School

Public website for G.S. Residential School in Sasaram, Bihar. The build generates static HTML, CSS and JavaScript. Node.js 22 or later is required and the project has no package dependencies.

## Local preview

```sh
npm start
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Run `npm test` to build and check page links, anchors, published PDFs, redirects and the admissions form output.

## Deploy on Netlify with Netlify Forms

1. Import the GitHub repository on Netlify. The included configuration publishes `dist/` using `npm run build`.
2. In **Forms**, enable form detection and redeploy. Confirm that the **admissions** form appears.
3. Under **Forms → Submission notifications**, add the school’s approved recipient. Netlify applies recipient eligibility rules, so use a verified eligible address or have the admissions team monitor submissions in the Netlify dashboard.
4. Send one test enquiry from the hosted site. Check that the confirmation page appears and that the admissions team receives the submission.
5. Point the school domain to the verified deployment when ready. Existing main-page and document links have redirects in the Netlify build.

[Netlify Forms setup](https://docs.netlify.com/manage/forms/setup/) · [Notification requirements](https://docs.netlify.com/manage/forms/notifications/)

## Other static hosts

Run `npm run build` and publish the contents of `dist/`. The default build prepares email drafts addressed to the school office. For another host, configure redirects from the generated `_redirects` file using that host’s routing rules. Old page paths also have static forwarding pages.

The canonical domain defaults to `https://gsresidentialschool.in/`. Set `SITE_URL` to the final HTTPS address if deploying under a different domain or subdirectory.

## Transfer certificates

The current WordPress website delegates transfer certificate searches to its school service provider. For continuity during the domain cutover, ask the provider for the supported lookup URL or keep the old lookup on a separate hostname. Set that HTTPS address as `TRANSFER_CERTIFICATE_URL` and rebuild. Until the URL is configured, the public transfer certificate page routes families to the school office. The repository contains no student records.

## Updating school information

- Edit school details, programme information, photo captions, public documents and older page routes in `src/content.mjs`.
- Edit page copy and layouts in individual modules under `src/pages/`. Routes are registered in `src/pages.mjs`, shared navigation and markup in `src/components.mjs`.
- Replace published files in `assets/documents/` and update their labels when new versions are issued.
- Photos, crest and PDFs originate from the school’s public website. Font licenses are in `assets/fonts/`.

## Admissions database and staff dashboard

The school dashboard is available at `/admissions/staff/` when `ENQUIRY_MODE=backend`. The new backend stores enquiries in Supabase PostgreSQL, sends their details through Resend and lets staff mark each enquiry New, Contacted or Closed.

1. In a school-owned Supabase project, apply [the admissions migration](supabase/migrations/20261214000000_admissions.sql). Existing Netlify Forms submissions remain in the existing Forms dashboard.
2. Add `gstarachandi@gmail.com` in Supabase Auth, turn off public sign-ups, and configure custom SMTP. In the Magic Link email template, include the six-digit code using `{{ .Token }}`. Staff sign in by entering this code on the dashboard.
3. Verify a school-approved sender domain in Resend. Set `ADMISSIONS_FROM_EMAIL` to a sender on that domain. Keep the API key and SMTP credentials in the corresponding provider settings.
4. Set these values for the Netlify Functions runtime. Store service credentials as secret values, with deployment access restricted to school administrators.

| Setting | Value |
| --- | --- |
| `SUPABASE_URL` | School Supabase project's HTTPS URL |
| `SUPABASE_PUBLIC_KEY` | Supabase publishable key |
| `SUPABASE_SERVICE_KEY` | Supabase secret key or legacy service-role key |
| `ADMISSIONS_STAFF_EMAILS` | `gstarachandi@gmail.com`, comma-separated for multiple approved staff accounts |
| `ADMISSIONS_RECIPIENTS` | `gstarachandi@gmail.com`, comma-separated for multiple approved recipients |
| `ADMISSIONS_RATE_SECRET` | Random secret used to hash IP addresses for submission limits |
| `ADMISSIONS_DASHBOARD_URL` | Full HTTPS link to the deployed `/admissions/staff/` page |
| `ADMISSIONS_FROM_EMAIL` | Sender address on the verified domain |
| `RESEND_API_KEY` | Resend API key with email sending permission |

Use a Git-connected Netlify build or a CLI deploy that bundles Functions. The existing Drop upload contains static files only. Set the build variable `ENQUIRY_MODE=backend` once the database, sign-in and email settings are ready. Before switching the public form, test a clearly marked enquiry on a staging deployment, check delivery at the school email address, and have the staff member verify sign-in and status changes. Pending notifications are retried every five minutes on a published Netlify deployment for up to 23 hours. A saved enquiry remains visible to staff if email delivery fails.

[Netlify Functions](https://docs.netlify.com/build/functions/get-started/) · [Supabase sign-in codes](https://supabase.com/docs/guides/auth/auth-email-passwordless) · [Supabase SMTP](https://supabase.com/docs/guides/auth/auth-smtp) · [Resend sender and email configuration](https://resend.com/docs/api-reference/emails/send-email)
