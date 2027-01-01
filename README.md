# AUTO54 — Global Automotive Parts Catalog

**Independent automotive catalog and vehicle research project based in Berlin, Germany.** Designed for worldwide coverage: vehicle identification, parts research and regional listing comparison in one interface.

[Open interactive demo](https://kakovkin21.github.io/auto54/) · [Catalog documentation](docs/catalog.md)

## Project positioning

AUTO54 is an early-stage open-source project, not a reseller or an affiliated catalog service. Its goal is to make vehicle and parts research accessible across Japanese, European and other markets. English is the initial interface language; Chinese, German, French, Polish and additional languages are planned.

## Primary catalog demonstration — Mitsubishi Lancer Cedia

| Field | Example |
|---|---|
| Model | Mitsubishi Lancer Cedia |
| Identifier | `CS2A-3009578` |
| Identifier type | Japanese chassis / frame number (not a 17-character VIN) |
| Vehicle market | Japan · right-hand drive |
| Frame family | CS2A |
| Catalog-level engine | 4G15 · 1.5 L |
| Exact grade / production date | Not verified |

The real chassis number is the main example. The application opens a catalog covering ten frame codes, including CS2A and CS5A with detailed demonstration data.

**Workflow:** enter VIN or chassis → identify recognized frame family → select frame → view variant matrix → choose a vehicle system → inspect component names and sample OEM references.

Catalog groups: engine, engine internals, transmission, power train, front axle and hub, brakes, suspension, exhaust, lighting, electrical, body and interior.

Sample OEM references are not confirmed fitment for the individual vehicle. Missing reference numbers are explicitly marked **Pending**, rather than invented. See [catalog documentation](docs/catalog.md) for coverage and verification limits.

## Germany market demonstration

A model-comparison interface for German listings. The images below are local repository assets linked to the previously selected listing references.

| BMW 318i · €4,990 | BMW 320i · €10,900 |
| :---: | :---: |
| [![BMW 318i](assets/bmw318.webp)](https://suchen.mobile.de/fahrzeuge/details.html?id=64571581362816&vip=1) | [![BMW 320i](assets/bmw320.webp)](https://www.kleinanzeigen.de/s-anzeige/bmw-320-3-limousine-320i/3604129874-216-7613) |
| [Mobile.de listing](https://suchen.mobile.de/fahrzeuge/details.html?id=64571581362816&vip=1) | [Kleinanzeigen listing](https://www.kleinanzeigen.de/s-anzeige/bmw-320-3-limousine-320i/3604129874-216-7613) |

Listing availability, prices and specifications may change or the original pages may be removed. The demonstration is not a live feed. Third-party listing photographs remain subject to the original rights holders' terms; these are the two existing example assets.

## Current implementation

- English responsive browser interface
- VIN format and Japanese frame-number checks
- Mitsubishi frame-family catalog, variant matrix and component groups
- Local demonstration listings and German-market comparison
- Two local BMW thumbnail assets
- Static web application, with no external runtime dependencies

## Run locally

From the repository root:

```bash
python3 -m http.server 8080
```

Open http://localhost:8080/ in a browser.

## Roadmap

1. Authorized vehicle-identification and OEM data integrations, with provenance and fitment validation.
2. Broader coverage for Japanese, German, American and other markets.
3. Supplier availability, prices and compatibility comparison.
4. German-market and international listing integrations using permitted feeds or APIs.
5. Regional search, monitoring and notifications.
6. Multilingual interface.

**Status:** transparent UI MVP. No complete electronic parts catalog (EPC), exact VIN decoding, real-time monitoring or live listing integration is claimed. Catalog samples must not be used alone to order parts.
## Illustrated parts catalog

The primary Cedia chassis example opens the independent illustrated parts navigator. Eleven system groups, selectable component diagrams, name/OEM filtering, frame selection and OEM copying demonstrate the intended EPC workflow. The drawings are original simplified navigation illustrations, not factory exploded views; exact compatibility and missing OEM numbers require a licensed catalog integration. The representative CS5A vehicle photo (not the individual CS2A chassis) is by DY5W-sport, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mitsubishi_CS5A_Lancer-Cedia_1800_SE-R_0712.JPG), under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/); resized and converted to WebP under the same license.
