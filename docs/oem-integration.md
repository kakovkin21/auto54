# Licensed OEM lookup integration

AUTO54's public GitHub Pages site is a static demo, not a licensed factory data service. The optional local Node.js backend implements the documented SoloCatalog API VIN/FRAME decode and vehicle-scoped parts search. A real provider key and permitted catalogue access are required; the integration has not yet been validated against a live authenticated response. No key or third-party factory database is included in this repository.

## Obtain access

- [SoloCatalog API](https://solocatalog.com/api) advertises 100 free API requests per account (not recurring), and requires registration to create a secret key. Its docs describe 17-character VIN and Japanese frame decoding, Mitsubishi Japan frame decoding, VIN-scoped Toyota/Lexus figures and part fitment statuses.
- Confirm that your account covers your intended brands, markets and use case, including the specific JDM chassis and public display rights. Do not copy or republish full catalogues, images or private responses into GitHub.
- Other possible sources: [Vinalfa API](https://vinalfa.com/api) supports VIN/FRAME and vehicle sections, diagrams and search with a dedicated subscription token; [Infomedia VIN & Parts API](https://ifmamericas.com/apis/vin-parts-ecommerce-api/) describes OEM vehicle and applicable-part data; [TecAlliance](https://www.tecalliance.net/products/cards/tecdoc-web-service) provides vehicle/aftermarket linkage, which is not necessarily individual factory fitment. No adapter is implemented for these alternatives.

## Run locally with a key

Node.js 22+ is required. Set the key as an environment variable, not in application files, HTML, shell history or published repository. In PowerShell, for example:

```powershell
$secureKey = Read-Host "SoloCatalog API key" -AsSecureString
$env:SOLOCATALOG_API_KEY = [System.Net.NetworkCredential]::new("", $secureKey).Password
npm start
```

Open http://127.0.0.1:8080/. Enter a full VIN or hyphenated FRAME in Parts finder. In OEM lookup, use the decode button or type a part name/number and search. No provider lookup happens automatically. The configured local service transmits the requested identifier to SoloCatalog; review its privacy/usage terms. Clear the variable after stopping the server.

API routes (loopback only):

- GET /api/oem/status — provider configuration status; never reveals the key.
- POST /api/oem/decode — JSON identifier; calls POST /api/v1/vin/decode.
- POST /api/oem/search — JSON identifier and query; calls POST /api/v1/lookup.

The adapter displays known structured identity and part fields and treats all results as candidates unless the provider explicitly sends `fitmentStatus: vin-confirmed`. It does not infer a number, fitment or availability. Blank/unrecognized response fields are not fabricated. The documented Toyota EPC confirmation status is not a blanket guarantee of other manufacturers' coverage. In particular, verify CS2A-3009578 in a live authenticated lookup before relying on any Mitsubishi results.

No public backend has been provisioned; the GitHub Pages interface explains this. A production deployment requires authenticated access, request throttling, quota controls, HTTPS, privacy review and provider permission for public display. Do not simply bind this local development server to the public internet.

## Acceptance checklist before enabling a public service

- [ ] Obtain an authorized key and confirm usage and image display rights.
- [ ] Test the known Cedia frame, a US VIN, Toyota JDM frame and negative cases using a live account.
- [ ] Validate actual payload field names, exact fitment status, ambiguous results and error/quota behavior against provider documentation.
- [ ] Compare returned numbers against authorized EPC records.
- [ ] Add source-backed diagram and supersession retrieval only where allowed.
- [ ] Deploy an authenticated HTTPS backend with cost/traffic limits.
