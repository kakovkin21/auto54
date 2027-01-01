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

Existing sample references in the demo are retained as illustrative catalog data, not verified compatibility. New component groups show Pending wherever an OEM reference is unavailable. Before purchasing a part, verify the full chassis number, production date, engine, gearbox, trim, market and supersession with an authorized source.

## Planned data architecture

Vehicle identifier → manufacturer / frame family → market and variant → system → component → verified OEM reference → supplier availability.

Each future sourced part should include reference provenance, market, applicable dates, variant constraints, supersession information and last verification date.
