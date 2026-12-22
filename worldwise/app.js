const MAP_URL = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-50m.json';
const COUNTRY_URL = 'https://raw.githubusercontent.com/mledoze/countries/master/countries.json';
const LANDMARKS = [
  ['Eiffel Tower', 'FR', 'Landmark'], ['Machu Picchu', 'PE', 'Landmark'], ['Table Mountain', 'ZA', 'Mountain'], ['Great Pyramids of Giza', 'EG', 'Landmark'], ['Mount Fuji', 'JP', 'Mountain'], ['Taj Mahal', 'IN', 'Landmark'], ['Uluru', 'AU', 'Landform'], ['Mount Kilimanjaro', 'TZ', 'Mountain'], ['Grand Canyon', 'US', 'Landform'], ['Petra', 'JO', 'Landmark'], ['Christ the Redeemer', 'BR', 'Landmark'], ['Mount Cook', 'NZ', 'Mountain']
].map(([name, cca2, type]) => ({ name, cca2, type }));
const WORLD_FEATURES = [
  ['Africa', 'Continent', [42, 48, 13, 25]], ['Antarctica', 'Continent', [45, 89, 25, 8]], ['Asia', 'Continent', [61, 35, 24, 22]], ['Europe', 'Continent', [51, 25, 13, 11]], ['North America', 'Continent', [21, 31, 22, 25]], ['South America', 'Continent', [32, 64, 13, 25]], ['Oceania', 'Continent', [84, 65, 16, 19]], ['Atlantic Ocean', 'Ocean', [43, 53, 11, 34]], ['Indian Ocean', 'Ocean', [65, 62, 16, 20]], ['Pacific Ocean', 'Ocean', [9, 54, 16, 36]], ['Arctic Ocean', 'Ocean', [48, 10, 28, 9]], ['Southern Ocean', 'Ocean', [50, 83, 44, 8]]
].map(([name, type, box]) => ({ name, type, box }));
const state = { mode: 'find', content: 'countries', style: 'plain', countries: [], target: null, worldTarget: null, selected: null, attempts: 0, hits: 0, svg: null, paths: null, projection: null };
const $ = (selector) => document.querySelector(selector);
const normalise = (value) => String(value || '').trim().toLocaleLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ');
const id3 = (value) => String(value).padStart(3, '0');

function countryName(country) { return country.name?.common || country.name; }
function targetable() { return state.countries.filter((country) => country.feature && country.cca2 && countryName(country) !== 'Antarctica'); }
function quizCountries() { return state.content === 'cities' ? targetable().filter((country) => country.capital?.[0]) : targetable(); }
function randomCountry(except) { const options = quizCountries().filter((country) => country !== except); return options[Math.floor(Math.random() * options.length)]; }
function setFeedback(message = '', tone = '') { const node = $('#feedback'); node.textContent = message; node.className = `feedback ${tone}`; }
function updateScore() { $('#score').textContent = `${state.hits} correct · ${state.attempts} attempts`; }

function promptForRound() {
  const target = state.target;
  const worldTarget = state.worldTarget;
  if (worldTarget) {
    $('#prompt').innerHTML = state.mode === 'name' ? `<h1>What ${worldTarget.type.toLowerCase()} is highlighted?</h1><p>Type its name, then choose a suggestion.</p>` : `<h1>Find <strong>${worldTarget.name}</strong></h1><p>Click its labelled region on the map.</p>`;
    $('#answer-form').hidden = state.mode !== 'name';
    $('#instructions').textContent = `Find the highlighted ${worldTarget.type.toLowerCase()} in the world-reference overlay.`;
    return;
  }
  if (!target) return;
  const name = countryName(target);
  const city = target.capital?.[0];
  const landmark = state.landmark;
  const flag = target.flags?.svg || target.flags?.png || '';
  const prompts = {
    find: landmark ? `<h1>${landmark.type}: <strong>${landmark.name}</strong></h1><p>Which country is it in? Click it on the map.</p>` : state.content === 'cities' ? `<h1>Which country is <strong>${city}</strong> in?</h1><p>Click the country on the map.</p>` : `<h1>Find <strong>${name}</strong></h1><p>Click ${name} on the map.</p>`,
    name: landmark ? `<h1>${landmark.name} is in which country?</h1><p>Type the country name, then choose a suggestion or check your answer.</p>` : state.content === 'cities' ? `<h1>${city} is in which country?</h1><p>Type the country name, then choose a suggestion or check your answer.</p>` : `<h1>What country is highlighted?</h1><p>Type the name, then choose a suggestion or check your answer.</p>`,
    flag: `<h1>Which country uses this flag?</h1><p><img class="prompt-flag" src="${flag}" alt="Flag of ${name}"></p>`,
    explore: `<h1>Explore the world</h1><p>Click any country to reveal its name and flag.</p>`
  };
  $('#prompt').innerHTML = prompts[state.mode];
  $('#answer-form').hidden = state.mode !== 'name';
  $('#instructions').textContent = state.content === 'landmarks' && state.mode !== 'flag' && state.mode !== 'explore' ? 'Use the landmark, mountain, or landform name to identify its country.' : state.content === 'cities' && state.mode !== 'flag' && state.mode !== 'explore' ? 'Read the city name, then identify its country on the map.' : { find: 'Read the country name, then click it on the map.', name: 'Identify the highlighted country. Type to see matching names.', flag: 'Read the flag, then click its country on the map.', explore: 'Click a country to inspect it. Select a game mode when you are ready.' }[state.mode];
}

function updateCard(country) {
  if (!country) { $('#country-card').hidden = true; return; }
  $('#country-card').hidden = false;
  $('#country-flag').src = country.flags?.svg || country.flags?.png || '';
  $('#country-flag').alt = `Flag of ${countryName(country)}`;
  $('#country-name').textContent = countryName(country);
  $('#country-meta').textContent = country.region || 'Country';
}

function pathClass(country) {
  if (!country) return 'country';
  const flag = state.style === 'flags' && country === state.target ? ' flag-fill' : '';
  if (state.mode === 'name' && country === state.target) return `country target${flag}`;
  if (country === state.selected) return `country ${country === state.target ? 'correct' : 'selected'}`;
  return `country${flag}`;
}

function refreshMap() {
  state.paths.attr('class', (feature) => pathClass(feature.country));
  if (state.style === 'flags' && state.target?.flags?.svg) {
    state.svg.select('#flag-image').attr('href', state.target.flags.svg);
  }
  document.querySelectorAll('.world-feature').forEach((node) => {
    const feature = WORLD_FEATURES.find((item) => item.name === node.dataset.feature);
    node.classList.toggle('target', feature === state.worldTarget && state.mode === 'name');
    node.classList.toggle('correct', feature === state.selected);
  });
}

function newRound() {
  document.body.classList.toggle('world-mode', state.content === 'world');
  state.selected = null;
  state.landmark = null;
  state.worldTarget = null;
  if (state.content === 'world' && state.mode !== 'explore') {
    state.target = null;
    state.worldTarget = pick(WORLD_FEATURES);
  } else if (state.content === 'landmarks' && state.mode !== 'explore') {
    state.landmark = pick(LANDMARKS);
    state.target = targetable().find((country) => country.cca2 === state.landmark.cca2) || randomCountry();
  } else {
    state.target = state.mode === 'explore' ? null : randomCountry(state.target);
  }
  $('#country-answer').value = '';
  $('#suggestions').replaceChildren();
  setFeedback();
  updateCard(null);
  promptForRound();
  refreshMap();
  if (state.mode === 'name') setTimeout(() => $('#country-answer').focus(), 0);
}

function chooseCountry(country) {
  if (!country) return;
  state.selected = country;
  updateCard(country);
  if (state.mode === 'explore') { setFeedback(`${countryName(country)} selected.`, ''); refreshMap(); return; }
  state.attempts += 1;
  const correct = country === state.target;
  if (correct) {
    state.hits += 1;
    setFeedback(`Correct — that is ${countryName(state.target)}.`, 'good');
    refreshMap();
    updateScore();
    setTimeout(newRound, 950);
  } else {
    setFeedback(`Not ${countryName(state.target)}. Try again.`, 'bad');
    refreshMap();
    updateScore();
  }
}

function checkTypedAnswer(value) {
  if (state.worldTarget) {
    state.attempts += 1;
    if (normalise(value) === normalise(state.worldTarget.name)) {
      state.selected = state.worldTarget; state.hits += 1; setFeedback(`Correct — ${state.worldTarget.name}.`, 'good'); refreshMap(); updateScore(); setTimeout(newRound, 950);
    } else { setFeedback('That is not the highlighted world feature. Try again.', 'bad'); updateScore(); }
    return;
  }
  if (!state.target) return;
  const answer = normalise(value);
  if (!answer) return;
  const names = [countryName(state.target), ...(state.target.name?.official ? [state.target.name.official] : [])].map(normalise);
  state.attempts += 1;
  if (names.includes(answer)) {
    state.selected = state.target;
    state.hits += 1;
    setFeedback(`Correct — ${countryName(state.target)}.`, 'good');
    updateCard(state.target);
    refreshMap(); updateScore(); setTimeout(newRound, 950);
  } else { setFeedback('That is not the highlighted country. Choose a suggestion or try again.', 'bad'); updateScore(); }
}

function suggestions(value) {
  const list = $('#suggestions'); list.replaceChildren();
  const query = normalise(value); if (!query) return;
  const options = state.worldTarget ? WORLD_FEATURES.filter((feature) => normalise(feature.name).includes(query)).map((feature) => ({ name: feature.name, feature })) : targetable().filter((country) => normalise(countryName(country)).includes(query)).map((country) => ({ name: countryName(country), country }));
  options.slice(0, 8).forEach((option) => {
    const item = document.createElement('li'); const button = document.createElement('button'); button.type = 'button';
    button.textContent = option.name;
    button.addEventListener('mousedown', (event) => { event.preventDefault(); $('#country-answer').value = option.name; list.replaceChildren(); checkTypedAnswer(option.name); });
    item.append(button); list.append(item);
  });
}

async function loadMap() {
  try {
    const [topology, countryData] = await Promise.all([fetch(MAP_URL).then((response) => response.json()), fetch(COUNTRY_URL).then((response) => response.json())]);
    const byNumericId = new Map(countryData.filter((country) => country.ccn3).map((country) => {
      country.flags = { svg: `https://flagcdn.com/${country.cca2.toLowerCase()}.svg` };
      return [id3(country.ccn3), country];
    }));
    const features = topojson.feature(topology, topology.objects.countries).features;
    state.countries = features.map((feature) => {
      const country = byNumericId.get(id3(feature.id));
      if (country) country.feature = feature;
      feature.country = country;
      return country;
    }).filter(Boolean);
    drawMap(features);
    $('#map-loading').hidden = true;
    $('#data-status').textContent = `${targetable().length} countries ready`;
    newRound();
  } catch (error) {
    $('#map-loading').textContent = 'Could not load the country map. Check the connection and reload.';
    $('#data-status').textContent = 'Map data unavailable';
    console.error(error);
  }
}

function drawMap(features) {
  const svg = d3.select('#world-map'); state.svg = svg;
  const box = $('#map-wrap').getBoundingClientRect(); const width = Math.max(640, box.width); const height = Math.max(360, box.height);
  svg.attr('viewBox', `0 0 ${width} ${height}`).attr('preserveAspectRatio', 'xMidYMid meet');
  state.projection = d3.geoNaturalEarth1().fitSize([width - 22, height - 22], { type: 'FeatureCollection', features });
  const path = d3.geoPath(state.projection);
  const defs = svg.append('defs'); const pattern = defs.append('pattern').attr('id', 'flag-pattern').attr('width', 1).attr('height', 1).attr('patternContentUnits', 'objectBoundingBox'); pattern.append('image').attr('id', 'flag-image').attr('width', 1).attr('height', 1).attr('preserveAspectRatio', 'xMidYMid slice');
  state.paths = svg.append('g').selectAll('path').data(features).join('path').attr('d', path).attr('class', (feature) => pathClass(feature.country)).attr('tabindex', (feature) => feature.country ? 0 : -1).attr('aria-label', (feature) => feature.country ? countryName(feature.country) : 'Unmapped country').on('click', (_, feature) => chooseCountry(feature.country)).on('keydown', (event, feature) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); chooseCountry(feature.country); } });
  const layer = svg.append('g').attr('id', 'world-layer');
  layer.selectAll('g').data(WORLD_FEATURES).join('g').attr('class', 'world-feature').attr('data-feature', (feature) => feature.name).attr('transform', (feature) => `translate(${feature.box[0] * width / 100},${feature.box[1] * height / 100})`).on('click', (_, feature) => selectWorld(feature)).each(function (feature) {
    const group = d3.select(this); group.append('rect').attr('width', feature.box[2] * width / 100).attr('height', feature.box[3] * height / 100).attr('rx', 12); group.append('text').attr('x', feature.box[2] * width / 200).attr('y', feature.box[3] * height / 200).text(feature.name);
  });
}

function selectWorld(feature) {
  if (state.content !== 'world' || state.mode === 'explore') return;
  state.selected = feature; state.attempts += 1;
  if (feature === state.worldTarget) { state.hits += 1; setFeedback(`Correct — ${feature.name}.`, 'good'); updateScore(); refreshMap(); setTimeout(newRound, 950); } else { setFeedback(`Not ${state.worldTarget.name}. Try again.`, 'bad'); updateScore(); refreshMap(); }
}

document.querySelectorAll('[data-mode]').forEach((button) => button.addEventListener('click', () => { state.mode = button.dataset.mode; document.querySelectorAll('[data-mode]').forEach((item) => item.classList.toggle('on', item === button)); newRound(); }));
$('#map-style').addEventListener('change', (event) => { state.style = event.target.value; refreshMap(); });
$('#quiz-content').addEventListener('change', (event) => { state.content = event.target.value; if (state.content === 'world' && state.mode === 'flag') { state.mode = 'name'; document.querySelectorAll('[data-mode]').forEach((item) => item.classList.toggle('on', item.dataset.mode === 'name')); } newRound(); });
$('#new-round').addEventListener('click', newRound);
$('#answer-form').addEventListener('submit', (event) => { event.preventDefault(); checkTypedAnswer($('#country-answer').value); });
$('#country-answer').addEventListener('input', (event) => suggestions(event.target.value));
window.addEventListener('keydown', (event) => { if (event.key.toLowerCase() === 'n' && !event.target.matches('input,select')) newRound(); if (event.key === 'Escape') { $('#country-answer').value = ''; $('#suggestions').replaceChildren(); } });
loadMap();
