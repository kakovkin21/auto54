const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const source = name => fs.readFileSync(path.join(root, name), 'utf8');
function boot() {
  const elements = new Map();
  function element() {
    return {
      value: '', innerHTML: '', textContent: '', hidden: false, style: {}, dataset: {},
      children: [], classList: { toggle() {}, add() {}, remove() {} },
      addEventListener() {}, setAttribute() {}, appendChild(child) { this.children.push(child); },
      scrollIntoView() {}, click() { this.onclick?.(); },
      querySelector() { return null; }, querySelectorAll() { return []; },
      insertAdjacentHTML(where, html) { this.innerHTML += html; }
    };
  }
  const get = selector => {
    if (!elements.has(selector)) elements.set(selector, element());
    return elements.get(selector);
  };
  const document = {
    querySelector: get,
    querySelectorAll: selector => selector === '.frame-choice' ? get('#frameList').children : [],
    createElement: element
  };
  get('#sort').value = 'Newest first';
  get('#vin').value = 'CS2A-3009578';
  get('#market').value = 'Japan';
  get('#category').value = 'All parts';
  const context = vm.createContext({ document, console, URL, AbortController, setTimeout, clearTimeout, fetch: async()=>{ throw new Error('test network disabled'); } });
  vm.runInContext(source('app.js'), context);
  vm.runInContext(source('catalog-visual.js'), context);
  vm.runInContext(source('vehicle-identification.js'), context);
  vm.runInContext(source('vehicle-research.js'), context);
  return { get, run: code => vm.runInContext(code, context) };
}

test('real chassis example opens the photo catalog', () => {
  const { get } = boot();
  get('#vinSearch').click();
  assert.match(get('#vinStatus').textContent, /CS2A family match/);
  assert.match(get('#vinResults').innerHTML, /Mitsubishi Lancer Cedia/);
  assert.equal(get('#vehicleCatalog').hidden, false);
  assert.equal(get('#frameList').children.length, 10);
  assert.match(get('#partDiagram').innerHTML, /assets\/parts\/bearing.png/);
  assert.doesNotMatch(get('#partDiagram').innerHTML, /<svg/);
});

test('frame selector and OEM references respect selected frame', () => {
  const { get, run } = boot();
  run("showFrame('CS2A'); showParts('front')");
  assert.match(get('#partsTable').innerHTML, /MU140067/);
  run("showFrame('CS5A'); showParts('front')");
  assert.equal(get('#frameTitle').textContent, 'CS5A');
  assert.doesNotMatch(get('#partsTable').innerHTML, /MU140067/);
  assert.match(get('#partsTable').innerHTML, /Pending/);
});

test('parts filtering and empty state', () => {
  const { get, run } = boot();
  run("showParts('front')");
  get('#partFilter').value = 'bearing';
  get('#partFilter').oninput();
  assert.match(get('#partsTable').innerHTML, /Front wheel bearing/);
  assert.doesNotMatch(get('#partsTable').innerHTML, /Front wheel hub bolt/);
  get('#partFilter').value = 'not-a-component';
  get('#partFilter').oninput();
  assert.match(get('#partsTable').innerHTML, /No components match/);
});

test('bad identifier does not produce a vehicle match', () => {
  const { get } = boot();
  get('#vin').value = 'BAD';
  get('#vinSearch').click();
  assert.match(get('#vinStatus').textContent, /Enter a valid VIN/);
  assert.equal(get('#vehicleCatalog').hidden, true);
});

test('German comparison retains both listing links and local image references', () => {
  const { get } = boot();
  const result = get('#germanyResults').innerHTML;
  assert.match(result, /BMW 318i/);
  assert.match(result, /BMW 320i/);
  assert.match(result, /https:\/\/suchen\.mobile\.de/);
  assert.match(result, /https:\/\/www\.kleinanzeigen\.de/);
  assert.match(result, /assets\/bmw318\.jpg/);
  assert.match(result, /assets\/bmw320\.jpg/);
});


test('Japanese comparison includes real listing references, yen prices and condition caveat', () => {
  const { get } = boot();
  const result = get('#japanResults').innerHTML;
  assert.match(result, /Toyota Mark II Tourer V/);
  assert.match(result, /Toyota Chaser Tourer V/);
  assert.match(result, /AU7407723382/);
  assert.match(result, /AU7378470162/);
  assert.match(result, /¥5,140,000/);
  assert.match(result, /¥4,450,000/);
  assert.match(result, /meter replaced/);
  assert.match(result, /actual power unverified/);
});

test('new VIN UI does not show the Mitsubishi catalog or send a request on format check', () => {
  const { get } = boot();
  get('#vin').value = '1HGCM82633A004352';
  get('#vinSearch').click();
  assert.equal(get('#vehicleCatalog').hidden, true);
  assert.match(get('#vinResults').innerHTML, /Decode with NHTSA/);
  assert.match(get('#vinResults').innerHTML, /Matches US check-digit formula/);
  assert.doesNotMatch(get('#vinResults').innerHTML, /Lancer Cedia/);
});

test('Japanese manufacturer frame references are clickable and no EPC is inferred', () => {
  const { get } = boot();
  get('#vin').value = ' jzx100-1234567 ';
  get('#vinSearch').click();
  assert.equal(get('#vehicleCatalog').hidden, true);
  assert.match(get('#vinResults').innerHTML, /Mark II \/ Chaser/);
  assert.match(get('#vinResults').innerHTML, /toyota-global.com/);
  assert.doesNotMatch(get('#vinResults').innerHTML, /1234567/);
  assert.match(get('#vinResults').innerHTML, /not the exact individual vehicle/);
});

test('selected part has clickable search links with no full chassis identifier', () => {
  const { get, run } = boot();
  run("showFrame('CS2A'); showParts('front')");
  assert.match(get('#partDetail').innerHTML, /google.com\/search/);
  assert.match(get('#partDetail').innerHTML, /MU140067/);
  assert.doesNotMatch(get('#partDetail').innerHTML, /3009578/);
  run("showFrame('CS5A')");
  assert.doesNotMatch(get('#partDetail').innerHTML, /MU140067/);
});

test('global part search finds OEM across systems and excludes mismatched frame', () => {
  const { get, run } = boot();
  run("showFrame('CS2A')");
  get('#allPartSearch').value = 'MR449770';
  get('#allPartSearch').oninput();
  assert.match(get('#allPartResults').innerHTML, /Front brake disc/);
  run("showFrame('CS5A')");
  assert.match(get('#allPartResults').innerHTML, /No matches/);
  get('#allPartSearch').value = 'oil filter';
  get('#allPartSearch').oninput();
  assert.match(get('#allPartResults').innerHTML, /Engine oil filter/);
});

test('photo details show source links and independently sourced candidate status', () => {
  const { get, run } = boot();
  run("showFrame('CS2A'); showParts('front'); selectPart(1)");
  assert.match(get('#partDetail').innerHTML, /Kugellager1_hg.jpg/);
  assert.match(get('#partDetail').innerHTML, /partsouq.com\/en\/search\/all\?q=MR403500/);
  assert.match(get('#partDetail').innerHTML, /exact fitment unverified/);
  assert.match(get('#partDetail').innerHTML, /Representative only/);
});
