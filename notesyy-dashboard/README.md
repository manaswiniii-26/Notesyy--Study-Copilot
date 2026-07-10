# Notesyy — Home Dashboard

Frontend-only build of the Home Dashboard: a 2-second animated splash that fades
into a minimal, spacious dashboard in a soft lavender / white theme.

## Setup

```bash
npm install
npm run dev
```

Tailwind and PostCSS are already configured (`tailwind.config.js`,
`postcss.config.js`). No other setup is required — `npm install` pulls in
`tailwindcss`, `framer-motion`, and `lucide-react` from `package.json`.

## Structure

```
src/
  App.jsx                    orchestrates splash -> dashboard transition
  index.css                  Tailwind layers + font import (Outfit / Inter)
  components/
    Logo.jsx                 reusable mark + wordmark, used on splash and header
    SplashScreen.jsx         full-screen animated intro (~2s)
    HomeDashboard.jsx        page shell: header + quick actions + subjects
    Header.jsx                logo, search, notifications, avatar — no greeting
    QuickActionCard.jsx      single quick action tile
    QuickActions.jsx         Library / Revision / Exam Timeline grid
    SubjectCard.jsx          subject tile: docs, portion covered, Continue
    SubjectsGrid.jsx         maps over subjects data
  data/
    quickActions.js
    subjects.js
```

## Notes

- The subject cards animate on hover and tap only — clicking one does not
  navigate anywhere yet, by design. Wire up routing in `SubjectCard.jsx`
  when the destination view exists.
- Quick action `onClick` handlers currently just log to the console —
  replace with real navigation/handlers when those flows are built.
- Colors and type are defined as design tokens in `tailwind.config.js`
  (`lavender` and `ink` scales, `display`/`body` font families) so the
  palette can be adjusted from one place.
