# AUTO54 — Global Automotive Parts Catalog

**Independent open-source automotive catalog based in Berlin, Germany, with a Japanese-car-first focus.** Designed for enthusiasts and owners of uncommon Japanese imports, especially in Germany, the United States, Mexico, the United Kingdom, Canada, France, Poland, the Netherlands and beyond, with worldwide coverage as the long-term goal.

[Open interactive demo](https://kakovkin21.github.io/auto54/) · [Join the community](https://github.com/kakovkin21/auto54/discussions/5) · [Catalog documentation](docs/catalog.md)

**Help build AUTO54:** [Beginner-friendly issues](https://github.com/kakovkin21/auto54/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22) · [Share your Japanese import parts-search needs](https://github.com/kakovkin21/auto54/issues/3).

## Project positioning

AUTO54 is an early-stage open-source project, not a reseller or an affiliated catalog service. Its goal is to help owners of Japanese vehicles whose local aftermarket catalogs may not recognize Japanese chassis numbers, unusual trims or regional model variants. The initial target communities are Germany, the United States, Mexico, the United Kingdom, Canada, France, Poland, the Netherlands and beyond; the project remains open to all markets. English is the initial interface language; Chinese, German, French, Polish, Spanish and additional languages are planned.

## Primary catalog demonstration — Mitsubishi Lancer Cedia

| Field | Example |
|---|---|
| Model | Mitsubishi Lancer Cedia |
| Identifier | `CS2A0009577` |
| Identifier type | Japanese chassis / frame number (not a 17-character VIN) |
| Vehicle market | Japan · right-hand drive |
| Frame family | CS2A |
| Catalog-level engine | 4G15 · 1.5 L |
| Exact grade / production date | Not verified |

The real chassis number is the main example. The application opens a catalog covering ten frame codes, including CS2A and CS5A with detailed demonstration data.

**Workflow:** enter VIN or chassis → identify recognized frame family → select frame → view variant matrix → choose a vehicle system → inspect component names and sample OEM references.

Catalog groups: engine, engine internals, transmission, power train, front axle and hub, brakes, suspension, exhaust, lighting, electrical, body and interior.

Sample OEM references are not confirmed fitment for the individual vehicle. Missing reference numbers are explicitly marked **Pending**, rather than invented. See [catalog documentation](docs/catalog.md) for coverage and verification limits.

## Japan market demonstration

Compare two Japanese domestic market Toyota JZX100 models using public Carsensor listing snapshots retrieved 2 January 2027.

| Specification | Toyota Mark II Tourer V | Toyota Chaser Tourer V |
|---|---|---|
| Year of first registration | 1998 | 1996 |
| Factory engine | 1JZ-GTE · 2.5 L turbo | 1JZ-GTE · 2.5 L turbo |
| Factory rated output | 280 PS | 280 PS |
| Listed transmission | 5-speed manual | 5-speed manual |
| Listed mileage | 107,000 km | 188,000 km; odometer replaced |
| Location | Ibaraki | Hokkaido |
| Listed domestic total price | ¥5,140,000 | ¥4,450,000 |
| Listing | [Carsensor Mark II](https://www.carsensor.net/usedcar/detail/AU7407723382/index.html) | [Carsensor Chaser](https://www.carsensor.net/usedcar/detail/AU7378470162/index.html) |
| Factory specs | [Catalog reference](https://www.carsensor.net/catalog/toyota/mark2/F003/M003G009/) | [Catalog reference](https://www.carsensor.net/catalog/toyota/chaser/F003/M002G001/) |

Both cars have reported repair history and modifications; individual measured power is unknown. Listing pages contain the original photos. Prices and availability may change; these are Japanese domestic listing totals, not export costs. No live marketplace feed is connected.

## Germany market demonstration

A model-comparison interface for German listings. The photographs below represent the models, not the individual vehicles in the linked listings.

| BMW 318i · €4,990 | BMW 320i · €10,900 |
| :---: | :---: |
| [![BMW 318i](assets/bmw318.jpg)](https://suchen.mobile.de/fahrzeuge/details.html?id=64571581362816&vip=1) | [![BMW 320i](assets/bmw320.jpg)](https://www.kleinanzeigen.de/s-anzeige/bmw-320-3-limousine-320i/3604129874-216-7613) |
| [Mobile.de listing](https://suchen.mobile.de/fahrzeuge/details.html?id=64571581362816&vip=1) | [Kleinanzeigen listing](https://www.kleinanzeigen.de/s-anzeige/bmw-320-3-limousine-320i/3604129874-216-7613) |

Listing availability, prices and specifications may change or the original pages may be removed. The demonstration is not a live feed. Photo credits: BMW 318i — [nakhon100, CC BY 2.0](https://commons.wikimedia.org/wiki/File:BMW_318i_(3133725159).jpg); BMW 320i — [M 93, attribution permission](https://commons.wikimedia.org/wiki/File:BMW_320i_(E90)_Facelift_front_20100410.jpg). See [third-party notices](THIRD_PARTY_NOTICES.md).

## Current implementation

- English responsive browser interface
- VIN format and US check-digit checks, optional NHTSA vPIC online decoding, and Japanese frame-family references
- Mitsubishi frame-family catalog, variant matrix and component groups
- Local demonstration listings, German-market comparison and Japanese JZX100 comparison
- Two local BMW thumbnail assets
- Static web application, with no external runtime dependencies

## Japanese vehicle directory and swap research

Browse 18 Japanese marques and 554 curated model/nameplate entries, including JDM classics, kei cars, luxury/export marques and commercial vehicles. The directory is a discovery index, not complete generation-level EPC coverage. Manufacturer membership reference: [JAMA](https://www.jama.or.jp/english/about/profile.html).

AUTO54 also aims to identify compatible OE replacements, supersessions and donor parts for swaps across models. Explore research scenarios for X100 + 1UZ-FE or 2JZ-GTE, Civic EK + K20A, and Skyline ER34 + RB26DETT. Each lists documented engine donor applications and systems requiring verification. These are not approved or verified conversions. The local OEM backend also supports a recipient/donor two-identifier comparison: it reports identical-reference candidates and unmatched returned parts without asserting unproven interchange. See [interchange research](docs/interchange.md).

## Licensed OEM integration (local backend)

The optional Node.js backend implements the documented SoloCatalog VIN/FRAME and vehicle-specific parts-search API. It requires a separately obtained provider key and authorized access; the public static site does not contain a secret or a licensed database. The backend was live-tested with a supplied key. Authentication succeeded, but the provider explicitly reports that the demo frame CS2A0009577 is outside its imported Toyota EPC, Nissan FAST and Mitsubishi ASA releases. Public backend deployment is still pending. See [setup and acceptance checklist](docs/oem-integration.md).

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
4. Japanese, German and international listing integrations using permitted feeds or APIs.
5. Regional search, monitoring and notifications.
6. Multilingual interface.

**Status:** transparent UI MVP. No complete electronic parts catalog (EPC), universal VIN decoding, exact OEM fitment, real-time monitoring or live listing integration is claimed. Catalog samples must not be used alone to order parts.
## Photo-based parts catalog and vehicle identification

The primary Cedia chassis example opens eleven system groups with real, openly licensed component photographs, selectable cards, a search across all groups, name/OEM filtering, clickable OEM lookups and reference copying. The photographs depict component types, not confirmed individual OEM items. Missing photos are explicitly marked. See [third-party notices](THIRD_PARTY_NOTICES.md).

Ten CS2A brake and front-axle candidate references are linked to an independent example catalog and individual number searches. That example is not the individual demo car: production date, grade, engine, gearbox and supersessions still require checking. Legacy unverified references are labeled separately.

VIN checks run locally. The optional [NHTSA vPIC API](https://vpic.nhtsa.dot.gov/api/) decodes a 17-character VIN when the user explicitly requests it; only supplied source fields are displayed. It primarily covers US-market vehicles and is not an EPC. The JDM frame-family index includes additional Toyota, Nissan and Honda models, with manufacturer references and component search links that omit individual serial numbers. See [catalog documentation](docs/catalog.md).

## Contributing and testing

**Own a Japanese import?** [Try the free demo](https://kakovkin21.github.io/auto54/) and [share your experience](https://github.com/kakovkin21/auto54/issues/1). If AUTO54 is useful to you, consider starring the repository to follow its development. Feedback, verified data corrections and pull requests are welcome. See [Contributing](CONTRIBUTING.md), [report a bug or suggest a correction](https://github.com/kakovkin21/auto54/issues/new/choose), and [Security policy](SECURITY.md).

Run the dependency-free automated catalog checks with Node.js 22 or later:

```bash
npm test
```

The tests exercise the local application logic using a DOM test double; they do not claim live listing validation or end-to-end browser coverage.

## License

Original source code and documentation are licensed under [MIT](LICENSE). Third-party photographs and other third-party materials are excluded; see [Third-party notices](THIRD_PARTY_NOTICES.md) for attribution and rights information. This project is early-stage and welcomes real-world testing and feedback.
