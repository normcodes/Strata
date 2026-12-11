# Strata storefront architecture

## Product and scope
A lightweight static header prototype for Strata, modeled on the supplied dark Bambu Lab navigation reference. The home page contains only the compact dark header, Strata logo, white navigation, hover dropdowns, green Store action, and account icon. The unfinished content below the header has been removed. Product and account preview pages remain separate static destinations.

## Structure and runtime
The root `index.html` renders the header. Preview pages are in `source/pages/`; shared styles are in `source/style/site.css`; browser interactions are in `source/java/animations/navigation.js`; the supplied logo is in `assets/images/strata-logo.png`. `manus-routes.json` declares routes. The site is served statically with Python's built-in HTTP server and requires no framework or dependencies. Application source is HTML, CSS, and JavaScript only; no TypeScript application file is used.

## Design and interaction
The reference supplies the visual direction: a compact black navigation band, high-contrast white labels, a vivid green Store action, and the user's own Strata mark instead of the reference company's branding. Menus open on desktop hover and keyboard focus. On touch-sized layouts the navigation stays visible without a hamburger/hide control; category buttons toggle their own dropdowns on tap. Escape and clicking outside close menus. Focus indicators remain visible and motion respects reduced-motion preferences.

The Store, profile, product, and account destinations are visual previews only. There is no authentication, live inventory, cart, checkout, payment processing, or customer data connection. Supabase is not used.
