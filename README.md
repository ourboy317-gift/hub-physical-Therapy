# Hub Physical Therapy

An editable, responsive website concept for **hubphysicaltherapy.com**. The website is built in plain HTML, CSS, and JavaScript with no installation or build dependencies.

Run `npm start` from this folder, then open http://127.0.0.1:4184/.

Run `npm run build` after editing the shared page template or adding routes. The deployable website is `dist/`. Use a web server rather than opening HTML files directly: assets use root-relative URLs.

## Design

The Fixd Feet reference supplied the homepage sequence, condition links, appointment navigation, provider section, three office panels, journal, and footer structure. Larchmont Physical Therapy informed the patient-centered approach. This is an original rebranded implementation, not a pixel-exact copy. The user approved adapting podiatry services to physical therapy.

Brand palette: deep teal `#103E42`, teal `#23666A`, aqua `#7CD9CB`, warm coral `#ED997D`, and pale green `#F3F8F7`. Original vector logo: `dist/assets/logo.svg`; standalone symbol: `dist/assets/mark.svg`.

The December 28 layout revision follows Fixd Feet more closely: a dark contact bar and overlay navigation, a compact uppercase service list in the hero, a full-width feature banner, a framed patient guide, paragraph-based practice information, centered square therapist portraits, dark office panels over an illustrative map, a centered blog list, and a dark footer. On phones, the contact details and appointment button stack above the logo bar, as in the reference. The existing Hub logo, colors, treatment catalog, routes, and demo form are retained. `dist/assets/logo-on-dark.svg` is the same Hub logo with white wordmark lettering for dark surfaces.

## Pages and behavior

28 routes include the homepage, services overview, eight treatment pages, team, three office details, office directory, new patients, billing, appointment preview, journal, five articles, policies, site map, and the doctors/team compatibility route. Includes mobile navigation, office dropdown, keyboard dismissible dialogs, display settings, expandable FAQs, printable patient guide, and validated appointment preview.

The form does not send or persist data. It displays a local summary with an edit option. Use fictional test values.

## Edit locations

- `dist/app.js`: business details, team profiles, service copy, journal articles, page rendering, and interactions.
- `dist/style.css`: styles and responsive layouts.
- `dist/reference-layout.css`: the reference-matching layout revision; loaded after the original styles.
- `dist/index.html`: shared document template, dialog content, and default metadata.
- `build.mjs`: route generation, sitemap, and preview robots rule.

## Craft Anything

Open this project folder in Craft Anything. `craft.json` identifies the project and edits the website in place. `craft-evidence.cany` holds the clean-room reference study; `qa-evidence.cany` holds inspection of this newly authored website. `reference/`, `inspiration/`, and `review/` hold responsive captures. `work/` contains reproducible capture and QA scripts and their outputs. The installed Craft CLI was used through its MCP interface for reference review, responsive screenshots, and scripted interaction checks.

The updated captures are in `review-reference-v3/`. The source before this layout revision is retained in `backups/before-reference-layout/`.

## Before going live

Business details, team names, phone numbers, addresses, and hours are illustrative. Verify and replace them. No professional qualifications, insurer participation, affiliations, or testimonials are asserted. The hero is AI-generated illustrative imagery. Connect a real secure booking solution, finish the business privacy and accessibility notices, and confirm the treatment descriptions. The robots file blocks indexing while this is a preview. The domain is named in the website but has not been purchased, connected, or deployed.

The downloadable website ZIP includes the app, source files, logo, image, fonts, Craft project manifest, and documentation; investigation archives and reference screenshots remain in the full local project folder.
