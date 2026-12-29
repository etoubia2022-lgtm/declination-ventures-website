# Declination Ventures website

Plain HTML, CSS, and JavaScript. There is no build step.

- `index.html`: services, how we engage, contact form
- `about.html`: Matt's background and the name
- `assets/site.css`: colour and type tokens from the September 2026 brand system
- `assets/form.js`: sends the contact form

Preview it with `python3 -m http.server` and open http://localhost:8000.

## Publish

In the repository, open Settings > Pages, choose "Deploy from a branch", then `main` and `/ (root)`.

## Leads

The form sends through [FormSubmit](https://formsubmit.co) to the address in the form's `action` in `index.html`.
The first submission from the live site sends that address a confirmation email. Leads arrive only after its link is clicked.
To change where leads go, change the address in the form's `action` and the `mailto:` links.
