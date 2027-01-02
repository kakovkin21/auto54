# AUTO54 catalog scope

## Identification model

AUTO54 distinguishes vehicle identity from a parts-market selection. A Japanese right-hand-drive vehicle can be searched by its actual chassis/frame number rather than requiring a standard 17-character VIN.

- Main example: Mitsubishi Lancer Cedia, `CS2A-3009578`.
- Origin market: Japan; right-hand drive.
- Recognized frame family: CS2A. Exact grade, gearbox, production date and individual factory configuration are not independently verified.
- Catalog-level reference: 4G15 family, 1.5 L; details depend on exact grade and production data.

## Frame-family navigation

The demonstration exposes CS2A, CS2V, CS2W, CS5A, CS5AR, CS5AZ, CS5W, CS6A, CT9A and CT9W. CS2A and CS5A include detailed family-level demonstration entries. Other frames require a complete authorized catalog integration before exact fitment can be established.

## Component navigation

| Group | Example components |
|---|---|
| Engine | Cylinder block, cylinder head, head gasket, oil pump, water pump |
| Engine internals | Piston, ring set, connecting rod, thrust washer, connecting rod bolt |
| Transmission | CVT assembly, manual gearbox, filter, drive shaft |
| Power train | Engine and transmission mounts |
| Front axle and hub | Hub bolt, bearing, knuckle, snap ring |
| Brakes | Brake disc and disc cover |
| Suspension | Shock absorber, lower arm, stabilizer link |
| Exhaust | Manifold, catalytic converter, muffler |
| Lighting | Headlamp, tail lamp, fog lamp |
| Electrical | Starter, wiring harness |
| Body and interior | Exterior panels, trim and interior parts |

## OEM reference validation

Ten brake and front-axle references (MU140067, MR403500, MR403405, MR403406, MB948961, MB808445, MR449770, MR449771, MR407861, MR407862) are listed in an independent example CS2A catalog; links are exposed beside the candidate numbers. The example is not the individual demo vehicle. Other existing references are labeled unverified legacy samples, not verified compatibility. New component groups show Pending wherever an OEM reference is unavailable. Before purchasing a part, verify the full chassis number, production date, engine, gearbox, trim, market and supersession with an authorized source.

## Planned data architecture

Vehicle identifier → manufacturer / frame family → market and variant → system → component → verified OEM reference → supplier availability.

Each future sourced part should include reference provenance, market, applicable dates, variant constraints, supersession information and last verification date.


## VIN and Japanese frame lookup

The [NHTSA vPIC API](https://vpic.nhtsa.dot.gov/api/) offers a public VIN decoder, mainly for US-market vehicles. The app checks VIN structure and the US check digit locally, then requests the API only after explicit user action. A response may be partial; the API does not provide OEM compatibility or bolt pattern. Unknown fields are left unknown. The automatic year code is not treated as an exact year.

Japanese chassis numbers use a separate family + serial workflow. The Toyota JZX100/JZX101/GX100, Nissan BNR32/BCNR33/BNR34/ER34 and Honda EK9 examples link to manufacturer lineage and specification references. Family matching is not a production-record lookup. External component searches omit the individual serial.

## Photos and reference lookup

Photographs from Wikimedia Commons are stored locally, with source and license links. They illustrate component types; they do not prove compatibility. No proprietary exploded-view drawings are copied. The search across all groups matches component names and only OEM candidates associated with the selected frame. Click a component to copy the candidate number or open its external research links.
