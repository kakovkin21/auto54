# auto54

An open-source automotive toolkit for finding car listings and preparing parts searches by VIN. The interface is country-agnostic and the demo currently uses **Berlin, Germany** as its starting city.

## Features

- Search by make and model
- Maximum price, city and road-radius filters
- Petrol, Japanese, owner-count and availability filters
- Sort by newest or lowest price
- VIN and Japanese chassis-number validation in the browser
- Basic WMI-based vehicle manufacturer recognition
- Parts search workflow with market and category selection
- **Primary Mitsubishi Lancer Cedia example using the real chassis number `CS2A-3009578`**
- Independent frame selector with CS2A, CS2V, CS2W, CS5A, CS5AR, CS5AZ, CS5W, CS6A, CT9A and CT9W
- Clickable vehicle catalog demo with CS2A and CS5A detailed variants
- Variant matrix for engine, transmission, drive, wheels, market and production status
- Expandable vehicle systems with sample OEM part references
- Popular German-market examples including BMW, Mercedes-Benz and Audi
- Responsive layout for desktop and mobile

## Run locally

Open `index.html` in a browser or run a static server:

```bash
python3 -m http.server 8080
```

Then open http://localhost:8080/auto54/

## Status and roadmap

This is a transparent user-interface MVP. Listing cards and parts results in `app.js` are sample data. The identification module accepts standard 17-character VINs and Japanese chassis/frame numbers such as `CS2A-3009578`. The Lancer Cedia example is preloaded as the main VIN/chassis search flow, and its listing opens the catalog demonstration. It does not claim to decode every identifier or connect to live parts catalogs yet. Listing prices are illustrative euro values for older vehicles: about €2,000 for the Lancer Cedia, €3,000 for the Honda Civic Ferio and €4,000 for the Toyota Corolla RunX.

The catalog demo uses public reference entries for the Lancer Cedia CS2A and CS5A families. It is an interface demonstration, not a complete EPC. Planned integrations include permitted vehicle-data APIs, regional parts catalogs, supplier links, stock and price comparison, server-side monitoring and notifications.

## Germany market search and comparison

The planned Germany module is designed to combine listings from permitted public sources and licensed integrations, then compare vehicles by price, year, engine, power, gearbox, equipment and location. The test interface includes a BMW 318i versus BMW 320i comparison. It must use each source according to its terms, robots.txt, API or feed license and applicable German and European law. The current repository contains a clearly labeled local demo and does not scrape live websites yet.
