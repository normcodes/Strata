# Strata storefront requirements

## Requested
- Use the business name Strata and the uploaded logo, replacing the Bambu Lab logo in the supplied reference.
- Recreate the compact dark header with white navigation, a green Store action, and a profile/account control.
- Open dropdown menus on hover and keyboard focus; make them usable by touch on mobile.
- Use plain HTML, CSS, and JavaScript.
- Keep `index.html` at the project root, CSS in `source/style`, JavaScript in `source/java/animations`, and supporting pages in `source/pages`.
- Commit the finished work to the user's GitHub repository after the project repository connection is approved.

## Static preview boundaries
- Keep the site static. Do not add a Supabase database, authentication, cart, checkout, payment processing, order handling, or customer data calls.
- Treat product and account content as previews only; avoid invented product specifications or live service claims.
- Use local assets and scripts; do not add remote dependencies.

## Acceptance checks
- The Strata logo and wordmark are visible on the dark header, and the Store button is visually prominent.
- Desktop dropdowns open on pointer hover and keyboard focus.
- Mobile navigation opens with a touch-friendly control; submenu buttons toggle accessibly.
- Escape/outside interaction can dismiss open menus; focus remains visible.
- Home, product-preview, and account-preview pages load through the static server and route manifest.
