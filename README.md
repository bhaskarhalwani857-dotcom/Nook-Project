# Nook

A responsive, installable customer app concept for rapid on-demand home help. It is intentionally brand-original, while covering the core customer journey: service discovery, city-aware helper matching, instant or scheduled slots, and booking feedback.

The included city directory covers Bengaluru, Delhi, Mumbai, Pune, Dehradun, and Hyderabad, with 100 fictional, anonymized seed profiles in total. `helpers.js` must be replaced with records from a consent-based, vetted provider system before production.

## Functional prototype features

- City selection and local helper matching
- Service browsing by category, plus saved favourites
- Booking form with schedule, address, and phone validation
- Booking confirmation, a stored booking history, and cancellation
- Editable contact/default address details
- Browser-local persistence for all prototype data (via `localStorage`)

## Run locally

Use any static web server from this folder, for example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`. Install it from a supported browser to use it like a mobile or desktop app.
