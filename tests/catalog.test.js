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
  const context = vm.createContext({ document, console });
  vm.runInContext(source('app.js'), context);
  vm.runInContext(source('catalog-visual.js'), context);
  return { get, run: code => vm.runInContext(code, context) };
}

test('real chassis example opens the illustrated catalog', () => {
  const { get } = boot();
  get('#vinSearch').click();
  assert.match(get('#vinStatus').textContent, /CS2A family match/);
  assert.match(get('#vinResults').innerHTML, /Mitsubishi Lancer Cedia/);
  assert.equal(get('#vehicleCatalog').hidden, false);
  assert.equal(get('#frameList').children.length, 10);
  assert.match(get('#partDiagram').innerHTML, /<svg/);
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
  assert.match(result, /assets\/bmw318\.webp/);
  assert.match(result, /assets\/bmw320\.webp/);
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
