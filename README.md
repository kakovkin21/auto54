# auto54

An open-source MVP for finding and monitoring car listings around an available city. The demo currently uses **Berlin** as the starting point.

## Features

- Search by make and model
- Maximum price filter
- Starting city and road-radius filters
- Petrol, Japanese, owner-count and availability filters
- Sort by newest or lowest price
- Responsive layout for desktop and mobile

## Run locally

Open `index.html` in a browser or run a static server:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/auto54/

## Status

This is a user-interface MVP. Listing data in `app.js` is sample data. The next development stage is to connect permitted listing sources, server-side monitoring and notifications.
