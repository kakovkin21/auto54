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

The adapter displays known structured identity and part fields and treats all results as candidates unless the provider explicitly sends `fitmentStatus: vin-confirmed`. It does not infer a number, fitment or availability. Blank/unrecognized response fields are not fabricated. The documented Toyota EPC confirmation status is not a blanket guarantee of other manufacturers' coverage. In particular, verify CS2A0009577 in a live authenticated lookup before relying on any Mitsubishi results.

No public backend has been provisioned; the GitHub Pages interface explains this. A production deployment requires authenticated access, request throttling, quota controls, HTTPS, privacy review and provider permission for public display. Do not simply bind this local development server to the public internet.

## Acceptance checklist before enabling a public service

- [ ] Obtain an authorized key and confirm usage and image display rights.
- [ ] Test the known Cedia frame, a US VIN, Toyota JDM frame and negative cases using a live account.
- [ ] Validate actual payload field names, exact fitment status, ambiguous results and error/quota behavior against provider documentation.
- [ ] Compare returned numbers against authorized EPC records.
- [ ] Add source-backed diagram and supersession retrieval only where allowed.
- [ ] Deploy an authenticated HTTPS backend with cost/traffic limits.

## Live key verification

On 2 January 2027 the supplied key was tested without saving it to disk or committing it. Authentication succeeded. The provider returned an explicit coverage error for CS2A0009577, stating that this Japan frame is not covered by its imported Toyota EPC, Nissan FAST or Mitsubishi ASA releases. The same key exposed the Mitsubishi catalogue model endpoint with 769 model records in release 2024.06.

This means the integration is live and authenticated, while the requested old Lancer Cedia frame still needs a provider release that contains that chassis. AUTO54 keeps the existing CS2A demo references labeled as candidates and will not present provider data as exact fitment when the provider reports no coverage.

The key was transmitted only to the provider's HTTPS API during the test and was not written to repository files, shell scripts, GitHub Actions, browser JavaScript or logs. For security, rotate the key after testing if it has been shared anywhere outside your private account.

## GitHub Actions smoke test

The repository includes `.github/workflows/oem-smoke.yml`. It can be started manually from the Actions tab or runs weekly. It queries `CS2A0009577` for `brake pad` and requires the expected front brake pad reference `MR569224` in the response.

For the workflow to run, add a repository Actions secret named `SOLOCATALOG_API_KEY` under **Settings → Secrets and variables → Actions**. The workflow never prints the key. GitHub does not expose repository secrets to pull requests from forks. The public Pages site remains keyless by design.
