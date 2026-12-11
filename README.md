# TECHITHON 2027 – Home page

Home, Flagship Events and Competitions views (hash routes). React 18 + Vite.

```
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
```

Structure: `src/App.jsx` (picks home or the `#flagship-events` page), `src/Home.jsx`, `src/pages/FlagshipEvents.jsx`, `src/data/flagshipEvents.js` (event data), `src/pages/Competitions.jsx` (`#competitions`, `#competitions-<category>`), `src/auth/` (AuthContext + validators: frontend-only prototype login/registration in localStorage, NOT secure), `src/pages/Register.jsx`, `Login.jsx`, `Dashboard.jsx` (`#register`, `#login`, `#dashboard`), `src/data/attendees.js`, `src/pages/Schedule.jsx` (`#schedule`, three day tabs, filters, timeline) and `src/data/schedule.js` (all schedule data, TBD until timings are confirmed), `src/data/competitions.js` (all 7 categories, 36 competitions, registration config; fill in the TBD values and set `REGISTRATION_ENDPOINT`), `src/components/` (Header, Hero, Footer, EventModal, CompetitionModal, RegistrationModal), `src/hooks.jsx`, `src/style.css`.

Single-file preview: `npx vite build && python3 tools/build-preview.py preview.html`
