# Strata storefront architecture

## Product and scope
A lightweight static storefront preview centered on the Strata navigation bar. The header follows the supplied Bambu Lab reference's compact dark strip, white navigation, dropdown menus, account area, and green Store action, but uses Strata branding and the uploaded logo. The product and account destinations are clearly marked previews; they do not imply live catalog, identity, or commerce services.

## Structure and runtime
- `index.html` is the home page.
- `source/pages/product.html` and `source/pages/account.html` are static preview pages.
- `source/style/site.css` contains all local styles.
- `source/java/animations/navigation.js` contains browser-only JavaScript for accessible menu behavior.
- `assets/images/strata-logo.png` is the user-supplied logo.
- `manus-routes.json` declares the served page routes; `app.config.ts` provides project branding metadata.
- Python's built-in static HTTP server serves the project on the configured preview port. No framework, package manager, remote scripts, backend, database, or external service is needed.

## Design system
**Design movement:** restrained industrial commerce, guided by the supplied reference rather than a pixel-for-pixel copy.

**Core principles:** compact navigation; clear hierarchy; accessible focus and touch states; avoid pretending placeholder destinations are working commerce features.

**Color philosophy:** near-black header makes the menu feel precise and tool-like; high-contrast white labels keep navigation legible; Strata green marks the primary Store action; warm off-white surfaces keep preview pages calm.

**Layout paradigm:** full-width horizontal masthead with a centered max-width content rail; dropdown panels anchor directly to their trigger; at narrow widths navigation becomes a collapsible touch menu.

**Signature elements:** a light logo tile against the dark bar; subtle chevrons beside menu triggers; a bright green Store button.

**Interaction philosophy:** hover and keyboard focus reveal desktop menus; click/tap toggles menus on small screens; Escape and outside clicks close menus; visible focus rings are retained.

**Animation:** short opacity/translation transitions only; respect reduced-motion preferences.

**Typography:** system sans-serif stack, compact medium-weight navigation, restrained letter spacing for the STRATA wordmark, and large but simple page headings. No remote fonts.

**Brand essence:** a clear, precise identity for a making-oriented storefront; personality: considered, practical, confident.

**Brand voice:** concise and useful. Example lines: “Explore the Strata preview.” “Choose a category to see what’s next.”

**Wordmark and logo:** use the supplied printer-mark image beside a locally typeset STRATA wordmark; do not substitute the Bambu Lab logo.

**Signature brand color:** vivid Strata green for the Store action.

## Navigation behavior
Top-level categories mirror the reference. Products, Filaments, Software, MakerWorld, Business & Institution, Explore, and Support have dropdowns; Accessories remains a direct link. The Store action points to the static product preview. Account points to a no-sign-in preview. Destination links are local and non-transactional.
