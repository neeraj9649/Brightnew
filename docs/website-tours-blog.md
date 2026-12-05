# Website tours, blog and contact form

The `bright/` website loads tour content from the API. The `BrightP/` admin portal manages it under **Tours**.

## Tour catalogue

| Package type | Website placement |
|---|---|
| Individual package | `/experiences`, and Top Experiences on the matching destination page. Featuring it also puts it in the home page Featured Experiences section. |
| Holiday package | `/packages` and up to three cards in Featured Holiday Packages on the matching destination page, with featured packages shown first. |

Destination pages show each catalogue section only when the API returns published packages of that type for the destination.

Both types use `/packages/{id}` for the detail page, where `id` is the tour's stable UUID. A title change does not change the URL. A draft or hidden tour does not appear on public lists or resolve by UUID.

The Experiences listing has a Location dropdown beside Sort By. It lists locations from published individual experiences. Changing location keeps the current sort and returns to the first page. Choose All Locations to clear the filter.

The destination pages are Dubai, Thailand and Rajasthan. Select the matching location in the admin tour editor to display the published package on that destination page. Migration `0054_rajasthan_destination.sql` moves existing Jaipur tour and story categories to Rajasthan. The former `/jaipur` URL redirects to `/rajasthan`.

Migration `0052_jaipur_experiences.sql` adds Jaipur sightseeing drafts under **Tours → Individual Packages**. Upload a card image and publish each draft to show it on the Rajasthan page and Experiences listing.

Migration `0053_thailand_experiences.sql` adds Thailand sightseeing drafts in the same catalogue, with text-only activity cards and visitor FAQs. Add a card image and publish each draft to show it on the Thailand page and Experiences listing.

Migrations `0055_jaisalmer_experiences.sql`, `0056_jodhpur_experiences.sql` and `0057_udaipur_experiences.sql` add six sightseeing drafts per city to the Rajasthan catalogue. Migration `0058_rajasthan_tour_cities.sql` fills the City field for the seeded attractions. The city and neighbourhood also appear in the travel information. Add a card image before publishing each draft.

The editor requires a package type, card title and card image. The detail heading can have a different title and hero image. The Destination field controls website filters. With Rajasthan selected, choose or enter an optional City to show it on tour cards and details. Leave City blank for multi-city tours. Duration, category and audience are optional. The overview, highlights, gallery, hotels, travel information, activities and FAQs are optional. Empty sections and their tabs are omitted. Create a package as a draft, then publish it from the editor or the catalogue.

Ordering starts with the display order configured in admin, with older records first for ties. The public listings fetch published database records without a local tour seed fallback. Migration `0040_tour_catalog.sql` adds the classification and presentation fields. Older records lack a classification and are outside the new catalogue. Existing slug-based review and booking routes still use their existing contract.

The Location dropdown in **Admin → Tours** filters drafts and published tours across the full catalogue. Dubai, Rajasthan and Thailand are always available in the dropdown. Changing the location returns to page one.

## API

- `GET /public/tours?package_type=individual|holiday&limit=15&offset=0` returns card data and the total. Optional `location` and `featured=true` filters can be combined.
- `GET /public/tours/id/{id}` returns the published tour details, including optional presentation data. Unknown and hidden tours return 404.
- Admin `GET /admin/tours/items?catalog=true` lists new catalogue tours including drafts. It accepts an optional `location` filter and returns `locations` for the full catalogue, regardless of the current filter or page. `POST /admin/tours/items` creates a tour, `PUT /admin/tours/items/{id}` edits it, and `PATCH /admin/tours/items/{id}/publication` sets its publication state.
- `GET /public/tours/{slug}`, `GET /public/tour-locations`, `POST /public/tours/{slug}/reviews`, `GET /public/tour-reviews` and `/admin/tours/reviews` retain the existing slug and moderation flows. Reviews appear publicly after approval.
- `POST /public/tours/{slug}/booking` sends a quotation email to `BOOKING_TO_EMAIL` (default `info@brightwingstravel.com`).
- `POST /public/tour-enquiries/otp` accepts the destination or tour draft and sends a six-digit code to the visitor's phone by SMS through the dedicated six-digit Twilio Verify service configured by `ENQUIRY_VERIFY_SERVICE_SID`. The Quick Enquiry card asks for name and phone and sends the page destination. The detail form includes the published tour's UUID, visitor email, optional travel date and group size.
- `POST /public/tour-enquiries/otp/{challenge_id}/verify` checks the code against the same draft. It saves the enquiry only after verification, then notifies the office. An optional top-level `whatsapp_opt_in` flag on verification records the visitor’s choice without changing the OTP-bound draft. Migration `0045_tour_enquiry_verification.sql` adds the challenge store. Migration `0047_enquiry_sms_verification.sql` stores the Twilio verification SID. The enquiry Verify service must be distinct from the account Verify service. Codes expire in ten minutes, have a five-attempt limit and are bound to the original form fields. Repeating verification for the same recent draft, including after an OTP resend, returns the saved enquiry ID.

### Tour enquiry WhatsApp template

The backend uses `bright_wings_tour_enquiry` (`HX3a61dfb446ff277339f7524eda4c26be`) after Twilio reports WhatsApp approval. Override the SID with `WHATSAPP_TOUR_ENQUIRY_CONTENT_SID` if needed. Verified destination and tour notifications go from `+919252153290` to `+917732957732`, and emails go to `info@brightwingstravel.com`. The office receives the destination or the specific published tour and its website link. Tour emails include the package type and duration when available and use the visitor address as Reply-To.

```text
New tour enquiry from the Bright Wings website

Tour: {{1}}
Name: {{2}}
Email: {{3}}
WhatsApp / phone: {{4}}
Preferred travel date: {{5}}
Travellers: {{6}}

Please contact the visitor to follow up.
```

When the date is blank, the notification says “Not specified”. Migration `0043_tour_enquiry_delivery.sql` stores the tour ID and the Twilio outcome alongside the enquiry.
After successful SMS verification and save, the enquiry forms show a confirmation with the visitor’s name and the destination, package or service. After an enquiry is verified, migration `0059_website_enquiry_sessions.sql` allows the backend to issue a first-party HttpOnly cookie for up to 90 days after the last verified enquiry. In the same browser and on the same website host, confirmation and autofill are restored after closing the tab or restarting the browser. Other enquiry forms prefill the last verified name and phone, plus email and group size when previously provided. **Send another enquiry** dismisses only the current confirmation. Clearing cookies or switching browsers requires another SMS verification. Travel dates and WhatsApp consent are entered separately for each enquiry. New submissions can reuse the verified browser session only for its associated phone. The server scopes a confirmation to the exact destination, package or service, and sends a fresh SMS when the session is unavailable or the visitor uses a different number. Migration `0046_tour_enquiry_reliability.sql` stores pending notifications in PostgreSQL so the worker can resume after a restart. Each failed send can retry up to two times. Accepted channels are skipped on subsequent attempts and delivery errors are recorded for staff follow-up.

Visitors can search or scroll through the supported countries and territories by name or calling code and enter a mobile number validated for that country. Both Quick Enquiry and the detailed package or service form offer an unchecked WhatsApp confirmation box at the SMS code step. When the visitor checks it and successfully verifies the code, migration `0044_tour_whatsapp_greetings.sql` stores the WhatsApp number and greeting progress. The backend attempts the visitor greeting as soon as Twilio accepts the office WhatsApp message and returns its message SID. The greeting worker can pick up an eligible message after a restart or a temporary template check failure. A verified retry can record an opt-in for an existing enquiry without sending another office notification. The greeting uses `bright_wings_tour_greeting` (`HXa35576af9f780a4216a7dd8b1c351c47`), with the visitor's name as variable 1. Override this with `WHATSAPP_TOUR_GREETING_CONTENT_SID` if needed. Pending greetings are checked for up to 48 hours. A greeting send is attempted once to avoid duplicates.

## Blog and contact

| Website part | Admin portal | API |
|---|---|---|
| Blog posts and comments | — | `GET /public/blog`, `GET /public/blog/{slug}`, `POST /public/blog/{slug}/comments`, and `/admin/blog/*` |
| Contact form | Email to `info@brightwingstravel.com` | `POST /public/enquiries` |
| Plan Your Trip | Email and office WhatsApp after SMS verification | `POST /public/tour-enquiries/otp` and its verification endpoint |

The contact form uses a searchable country calling-code picker, accepts valid landline and mobile numbers, and sends the full international number with the visitor’s name, email, subject and message. The API saves the enquiry first and emails it using `ENQUIRY_SMTP_*` with the visitor's email as Reply-To. The form confirms that the message was sent only if the API returns `email_sent: true`. If SMTP fails, the saved enquiry remains available in the database and the visitor sees a delivery notice.

Plan Your Trip includes the destination, dates, group size, traveller type, budget preference and additional requirements in the email. Visitors travelling with children enter each child’s age. The approximate trip budget and email address are optional. The country picker validates the mobile number and the SMS code goes to that full international number. After SMS verification, the office WhatsApp notification uses `bright_wings_trip_plan_enquiry` (`HX224352e492e34dbc1d8899443dbbb992`) once Twilio reports approval. `WHATSAPP_TRIP_PLAN_CONTENT_SID` optionally overrides the default. Email delivery runs independently, including while WhatsApp approval is pending.

Migration `0042_enquiry_subject.sql` adds the stored subject. Older submitters can omit it, in which case the API uses “General Enquiry”. For local development, set `VITE_PUBLIC_API_URL` in `bright/` to the backend base URL.

Blog comments are pending until approved. The backend still supports hiding posts and moderating comments through the admin API. The admin portal has no Blog page.
Migration `0041_clear_blog_data.sql` clears existing blog posts and comments once at backend start-up. New posts can still be created through the admin API.

## Deployment

1. Deploy the backend first so its start-up migration adds the verification table and exposes the OTP routes. Deploy the website immediately after the backend because the old direct tour enquiry endpoint has been replaced. Allow the website's exact origins in the API's CORS settings.
2. Deploy the `BrightP/` admin portal.
3. Run the production build in `bright/` and deploy `dist/`, including its `.htaccess`. The SPA fallback serves direct visits to `/packages/{id}` and `/experiences`. The public catalogue defaults to `https://bp.nsiif.in`. Use `VITE_TOURS_API_URL` to target another API.
   Upload the hashed `assets/`, `js/` and `css/` files before publishing the new `index.html`. The homepage video and its poster are included in `assets/`. The original recording is stored locally under `bright/media-source/` outside the deployment artifact. Flush the Hostinger CDN cache after publishing if the site still serves old asset responses.

## Website services

The homepage Services section reads published cards from `GET /public/services`. Each card opens `/services/{slug}`, which reads the matching published record. A draft is visible only in BrightP. Website service enquiries use the same SMS verification, delivery queue and WhatsApp confirmation flow as tour enquiries. The API resolves the published service by slug and includes its title and link for the office.

In BrightP, open **Website Services** to create a draft or edit a service. The editor manages the title, description, images, offers, benefits, display order and publishing. Every service uses the shared detailed enquiry form. The API creates the page slug from the initial title and preserves it during edits. Migration `0048_website_services.sql` copies the six existing service offerings into the editable catalogue. Deploy the backend before updating BrightP and the public website.


## Deleting website catalogue entries

Admins can permanently delete a service or tour from its card in the portal. The confirmation identifies the item and, for tours, explains that its reviews will also be deleted. Past enquiries are retained. The admin API uses `DELETE /admin/website-services/{slug}` and `DELETE /admin/tours/items/{id}`.

## Traveller stories

Admins create and edit stories under **Traveller Stories** in the portal sidebar. The location dropdown includes the standalone website destinations and locations from the tour catalogue. Each story needs a title, portrait thumbnail and description. Admins may upload one optional MP4 or WebM video up to 100 MB. The portrait thumbnail serves as the poster on the public story page. Deploy the updated PHP uploader and apply the story-video upload limits in Nginx and Hostinger before enabling uploads.

Saving makes the story public on the matching destination and package detail pages. **Show on homepage** is off by default and only controls the homepage carousel and its featured list. The homepage section is hidden when no stories are featured.

`GET /public/stories` lists story cards and accepts `location`, `home=true`, `limit` and `offset`. `GET /public/stories/{id}` provides the full story for the website's `/stories/{id}` route. Admin-only `GET /admin/stories/locations` provides the dropdown options. Admins list and create stories with `GET` and `POST /admin/stories` and edit with `PUT /admin/stories/{id}`.

Deploy the backend first so migration `0051_traveller_stories.sql` runs and the routes are available before publishing the portal and website.

### Website enquiry session deployment

Deploy the backend with migration `0059_website_enquiry_sessions.sql` before deploying the website. The production Apache rewrite in `bright/public/.htaccess` routes the public tour-enquiry OTP and session endpoints through `enquiry-session.php` on the website host. PHP cURL is required. Vite proxies these requests locally using `VITE_PUBLIC_API_URL`, then `VITE_TOURS_API_URL` as a fallback, so the cookie belongs to localhost during local testing. The website cookie grants access to enquiry confirmation, prefills and `POST /public/tour-enquiries/session/submit` for its verified number. A fresh SMS verification is required when the session expires, or when the visitor submits with a different mobile number.
