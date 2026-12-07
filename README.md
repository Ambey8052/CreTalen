# CreTalen

Talent management for creators: brand deals, content repurposing, a tax and contract desk, studios, and live contests and events.

A MERN app:
- **`frontend/`**: React 19, Vite and Tailwind CSS 4, organised as models, views and controllers.
- **`backend/`**: Express 5 and MongoDB through Mongoose 9, also organised as models, controllers and routes.

## Run it

You need Node 20 or newer, and MongoDB (installed locally, or a MongoDB Atlas connection string).

```bash
npm run install:all                     # installs the root, backend and frontend packages
cp backend/.env.example backend/.env    # then set MONGO_URI
npm run seed                            # writes the four starter live events
npm run dev                             # API on :5000 and the site on :5173
```

Open http://localhost:5173. In development, Vite forwards `/api` requests to the Express server.

| Script | Does |
|---|---|
| `npm run dev` | API and site together, both reloading on change |
| `npm run seed` | upserts the live events into MongoDB |
| `npm run build` | builds the site into `frontend/dist` |
| `npm start` | runs the API in production mode |

## Structure

```
frontend/
  index.html               head tags, fonts, the design kit's CSS
  public/assets/           design kit (system.css, motion, moments, diagrams, icons), served as plain files
  public/img/              photographs and logo
  src/
    models/                data and data access
      siteContent.js         every word and picture on the page
      eventModel.js          live events: fetch from /api/events, fallback list, price format
      bookingModel.js        booking form fields, payload, POST /api/bookings
      api.js                 the one fetch client (VITE_API_URL in production)
    controllers/           behaviour, as React hooks
      useDesignKit.js        starts the kit's scripts after the first render
      useEventsController.js loads events and prepares the cards
      useBookingController.js sends the form, sets the status line
    views/                 presentation only
      layout/                Header, Footer, ActionBar (rendered into <body> through a portal)
      sections/              Hero, Deals, Content, Studio, LiveEvents, Money, Faq, Process, Booking
      components/            Arrow, Doodle
    App.jsx                puts the sections in order
    index.css              Tailwind (tw: prefix) and two moment overrides

backend/
  server.js                loads .env, connects MongoDB, starts Express
  src/
    app.js                 middleware (helmet, cors, JSON) and routes
    config/db.js           Mongoose connection
    models/                Booking, Event (schemas and validation messages)
    controllers/           bookingController, eventController
    routes/                /api/bookings, /api/events
    middleware/            404 and error handling (validation errors returned per field)
    seed/seedEvents.js     starter events
```

## API

| Method | Path | Body or result |
|---|---|---|
| GET | `/api/health` | `{ ok: true }` |
| GET | `/api/events` | active events, in sort order |
| GET | `/api/events/:slug` | one event |
| POST | `/api/bookings` | `{ name, email, page, followers, help }` → 201, or 400 with `errors` per field |
| GET | `/api/bookings` | bookings list; **development only** until authentication is added |

`POST /api/bookings` accepts 10 requests per IP address per 15 minutes. It saves only the five form fields, so a client cannot set `status` itself.

## Tailwind and the design kit

The page's design system is the Taste Skill kit in `public/assets`. It works as the base layer, so Tailwind's own reset (preflight) is turned off.
- **Prefix:** every Tailwind utility carries the `tw:` prefix, as in `tw:mt-6` or `tw:max-sm:p-6`. Without it, kit classes such as `grid`, `start-7` and `span-6` would collide with Tailwind utilities of the same name.
- **Important:** the kit's rules sit outside any CSS layer, so a utility that must override one of them ends in `!`, as in `tw:aspect-square!`.

The kit's scripts (nav menu, form checks, hover motion, the pinned process section, the diagram) are plain JavaScript modules that read the page once it is rendered. `useDesignKit` loads them after React's first render.

## Before launch

- Set `MONGO_URI` (MongoDB Atlas) and `CLIENT_ORIGIN` in the backend environment, and `VITE_API_URL` for the frontend build if the API runs on another domain.
- Put authentication in front of `GET /api/bookings`.
- Confirm the live events' names and prices; they are placeholders (`npm run seed`, or edit them in MongoDB).
- Decide the brand spelling: the logo reads "CreTalent", the page text says "CreTalen".
- Replace the stand-in photographs that show other brands (Benefit, Cosmetips/Murad, "glow for it", SmartFlow).
