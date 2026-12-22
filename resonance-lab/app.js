const EARTH_SOLAR_FREQUENCY = 0.00001157407407;
const EARTH_SIDEREAL_FREQUENCY = 0.00001160575547;
const AUDIBLE_SCALE = 10000000;
const MIN_AUDIBLE_FREQUENCY = 20;
const SPEED_OF_SOUND = 343;

const labState = {
  module: "standing-waves",
  mode: "standing",
  view: "linear",
  audioReady: false,
  isPlaying: false,
  animationFrame: 0,
  timeSeconds: 0,
  values: {
    frequency: 220,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 1,
    volume: 0.18
  }
};

const waveConfig = {
  canvasPadding: 48,
  samples: 420
};

const presets = {
  fundamental: {
    frequency: 220,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 1,
    volume: 0.18
  },
  "second-harmonic": {
    frequency: 440,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 180,
    animationSpeed: 1.35,
    volume: 0.15
  },
  mismatch: {
    frequency: 196,
    amplitudeA: 0.9,
    amplitudeB: 0.52,
    phase: 60,
    animationSpeed: 0.8,
    volume: 0.18
  },
  "earth-solar-reference": {
    frequency: EARTH_SOLAR_FREQUENCY,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 0.4,
    volume: 0.18
  },
  "earth-sidereal-reference": {
    frequency: EARTH_SIDEREAL_FREQUENCY,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 0.4,
    volume: 0.18
  },
  "earth-solar-audible": {
    frequency: EARTH_SOLAR_FREQUENCY * AUDIBLE_SCALE,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 1,
    volume: 0.18
  },
  "earth-sidereal-audible": {
    frequency: EARTH_SIDEREAL_FREQUENCY * AUDIBLE_SCALE,
    amplitudeA: 0.8,
    amplitudeB: 0.8,
    phase: 0,
    animationSpeed: 1,
    volume: 0.18
  },
  "glass-bloom": {
    keepFrequency: true,
    amplitudeA: 0.152,
    amplitudeB: 0.712,
    phase: 11.8,
    animationSpeed: 0.32,
    volume: 1
  },
  "night-lattice": {
    frequency: 511.305958,
    amplitudeA: 0.837,
    amplitudeB: 0.213,
    phase: 11.8,
    animationSpeed: 0.02,
    volume: 1
  },
  "pi-wall": {
    frequency: 400.71996,
    amplitudeA: 3.14,
    amplitudeB: 3.14,
    phase: 360,
    animationSpeed: 0.07,
    volume: 1
  }
};

const dom = {
  canvas: document.getElementById("waveCanvas"),
  playToggle: document.getElementById("playToggle"),
  resetButton: document.getElementById("resetButton"),
  audioState: document.getElementById("audioState"),
  wavelengthValue: document.getElementById("wavelengthValue"),
  nodeSpacingValue: document.getElementById("nodeSpacingValue"),
  quarterWaveValue: document.getElementById("quarterWaveValue"),
  nodeCountValue: document.getElementById("nodeCountValue"),
  patternQuality: document.getElementById("patternQuality"),
  modeValue: document.getElementById("modeValue"),
  inputs: {
    frequency: document.getElementById("frequency"),
    amplitudeA: document.getElementById("amplitudeA"),
    amplitudeB: document.getElementById("amplitudeB"),
    phase: document.getElementById("phase"),
    animationSpeed: document.getElementById("animationSpeed"),
    volume: document.getElementById("volume")
  },
  ranges: {
    frequency: document.getElementById("frequencyRange"),
    amplitudeA: document.getElementById("amplitudeARange"),
    amplitudeB: document.getElementById("amplitudeBRange"),
    phase: document.getElementById("phaseRange"),
    animationSpeed: document.getElementById("animationSpeedRange"),
    volume: document.getElementById("volumeRange")
  },
  displays: {
    frequency: document.getElementById("frequencyDisplay"),
    amplitudeA: document.getElementById("amplitudeADisplay"),
    amplitudeB: document.getElementById("amplitudeBDisplay"),
    phase: document.getElementById("phaseDisplay"),
    animationSpeed: document.getElementById("animationSpeedDisplay"),
    volume: document.getElementById("volumeDisplay")
  },
  presetButtons: Array.from(document.querySelectorAll("[data-preset]")),
  modeButtons: Array.from(document.querySelectorAll("[data-mode]")),
  viewButtons: Array.from(document.querySelectorAll("[data-view]"))
};

const ctx = dom.canvas.getContext("2d");
let audioContext = null;
let masterGain = null;
let monitorGain = null;
let monitorOscillator = null;

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function parseNumericInput(key, rawValue) {
  const trimmed = rawValue.trim();
  const parsed = Number(trimmed);

  if (!Number.isFinite(parsed)) {
    return labState.values[key];
  }

  switch (key) {
    case "frequency":
      return Math.max(parsed, 0);
    case "amplitudeA":
    case "amplitudeB":
      return clamp(parsed, 0, 4);
    case "volume":
      return clamp(parsed, 0, 1);
    case "animationSpeed":
      return clamp(parsed, 0, 12);
    default:
      return parsed;
  }
}

function formatInputValue(key, value) {
  switch (key) {
    case "frequency":
      return value < 1
        ? value.toFixed(14).replace(/0+$/, "").replace(/\.$/, "")
        : value.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
    default:
      return value.toFixed(6).replace(/0+$/, "").replace(/\.$/, "");
  }
}

function formatDistance(value) {
  if (value >= 1000) {
    return `${(value / 1000).toFixed(3)} km`;
  }
  if (value >= 0.01) {
    return `${value.toFixed(3)} m`;
  }
  return `${value.toExponential(3)} m`;
}

function getEffectivePhaseRadians() {
  const phaseRadians = degreesToRadians(labState.values.phase);
  if (labState.mode === "cancellation") {
    return phaseRadians + Math.PI;
  }
  return phaseRadians;
}

function getWavelengthMeters() {
  const safeFrequency = Math.max(labState.values.frequency, 1e-12);
  return SPEED_OF_SOUND / safeFrequency;
}

function getWaveNumber() {
  const width = dom.canvas.clientWidth || dom.canvas.width;
  const wavelengthMeters = getWavelengthMeters();
  const metersPerViewport = Math.max(wavelengthMeters * 1.2, wavelengthMeters / 8, 1);
  return (Math.PI * 2) / Math.max(metersPerViewport / width, 1 / width);
}

function calculateEnvelope(x, phaseRadians) {
  const { amplitudeA, amplitudeB } = labState.values;

  if (labState.mode === "cancellation") {
    return Math.abs(amplitudeA - amplitudeB);
  }

  return Math.sqrt(
    (amplitudeA * amplitudeA) +
    (amplitudeB * amplitudeB) +
    (2 * amplitudeA * amplitudeB * Math.cos((2 * getWaveNumber() * x) + phaseRadians))
  );
}

function estimateVisibleNodes(phaseRadians) {
  if (labState.mode === "cancellation") {
    return Math.abs(labState.values.amplitudeA - labState.values.amplitudeB) < 0.01 ? 1 : 0;
  }

  const width = dom.canvas.clientWidth || dom.canvas.width;
  let count = 0;
  let previousEnvelope = calculateEnvelope(0, phaseRadians);

  for (let i = 1; i <= 200; i += 1) {
    const x = (width * i) / 200;
    const envelope = calculateEnvelope(x, phaseRadians);
    if (previousEnvelope > 0.08 && envelope <= 0.08) {
      count += 1;
    }
    previousEnvelope = envelope;
  }

  return Math.max(count, 1);
}

function degreesToRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function getPatternLabel() {
  const mismatch = Math.abs(labState.values.amplitudeA - labState.values.amplitudeB);

  if (labState.mode === "cancellation") {
    return mismatch < 0.01 ? "Null" : mismatch < 0.08 ? "Near-null" : "Residual";
  }

  return mismatch < 0.08 ? "Near-ideal" : mismatch < 0.24 ? "Partial" : "Biased";
}

function updateModeButtons() {
  dom.modeButtons.forEach((button) => {
    const active = button.dataset.mode === labState.mode;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function updateViewButtons() {
  dom.viewButtons.forEach((button) => {
    const active = button.dataset.view === labState.view;
    button.classList.toggle("active", active);
    button.setAttribute("aria-pressed", active ? "true" : "false");
  });
}

function syncControls() {
  Object.entries(labState.values).forEach(([key, value]) => {
    const formatted = formatInputValue(key, value);
    dom.inputs[key].value = formatted;
    dom.displays[key].textContent = formatted;
    if (key !== "frequency" || value <= 1200) {
      dom.ranges[key].value = String(value);
    }
  });
  updateModeButtons();
  updateViewButtons();
  updateDerivedReadouts();
}

function updateDerivedReadouts() {
  const wavelength = getWavelengthMeters();
  const phaseRadians = getEffectivePhaseRadians();
  const nodeGap = wavelength / 2;
  const quarterWave = wavelength / 4;
  const audible = labState.values.frequency >= MIN_AUDIBLE_FREQUENCY;

  dom.wavelengthValue.textContent = formatDistance(wavelength);
  dom.nodeSpacingValue.textContent = formatDistance(nodeGap);
  dom.quarterWaveValue.textContent = formatDistance(quarterWave);
  dom.nodeCountValue.textContent = String(estimateVisibleNodes(phaseRadians));
  dom.patternQuality.textContent = getPatternLabel();
  dom.modeValue.textContent = audible ? "Audible" : "Visual only";
}

function readInputs() {
  Object.keys(labState.values).forEach((key) => {
    labState.values[key] = parseNumericInput(key, dom.inputs[key].value);
  });
  syncControls();
  if (labState.audioReady) {
    syncAudio();
  }
}

function readRangeValue(key) {
  labState.values[key] = parseNumericInput(key, dom.ranges[key].value);
  syncControls();
  if (labState.audioReady) {
    syncAudio();
  }
}

async function ensureAudio() {
  if (labState.audioReady) {
    return;
  }

  audioContext = new (window.AudioContext || window.webkitAudioContext)();
  masterGain = audioContext.createGain();
  masterGain.gain.value = 0;
  masterGain.connect(audioContext.destination);

  monitorGain = audioContext.createGain();
  monitorGain.gain.value = 0;
  monitorGain.connect(masterGain);

  labState.audioReady = true;
  createMonitorOscillator();
}

function createMonitorOscillator() {
  if (!audioContext || monitorOscillator) {
    return;
  }

  const now = audioContext.currentTime;
  monitorOscillator = audioContext.createOscillator();
  monitorOscillator.type = "sine";
  monitorOscillator.frequency.value = Math.max(labState.values.frequency, 0.000001);
  monitorOscillator.connect(monitorGain);
  monitorOscillator.start(now);
  syncAudio();
}

function getMonitorAmplitude() {
  const { amplitudeA, amplitudeB } = labState.values;
  const phaseRadians = getEffectivePhaseRadians();
  const combined = Math.sqrt(
    (amplitudeA * amplitudeA) +
    (amplitudeB * amplitudeB) +
    (2 * amplitudeA * amplitudeB * Math.cos(phaseRadians))
  );

  return clamp(combined / 6.5, 0, 1);
}

function syncAudio() {
  if (!audioContext || !masterGain || !monitorGain || !monitorOscillator) {
    return;
  }

  const { frequency, volume } = labState.values;
  const audible = frequency >= MIN_AUDIBLE_FREQUENCY;
  const targetMaster = labState.isPlaying && audible ? volume : 0;
  const targetMonitor = labState.isPlaying && audible ? getMonitorAmplitude() : 0;

  masterGain.gain.setTargetAtTime(targetMaster, audioContext.currentTime, 0.04);
  monitorGain.gain.setTargetAtTime(targetMonitor, audioContext.currentTime, 0.05);
  monitorOscillator.frequency.setTargetAtTime(Math.max(frequency, 0.000001), audioContext.currentTime, 0.03);
}

async function toggleAudio() {
  await ensureAudio();
  if (audioContext.state === "suspended") {
    await audioContext.resume();
  }
  labState.isPlaying = !labState.isPlaying;
  syncAudio();
  updateAudioUi();
}

function updateAudioUi() {
  const audible = labState.values.frequency >= MIN_AUDIBLE_FREQUENCY;
  if (labState.isPlaying && !audible) {
    dom.audioState.textContent = "Muted <20 Hz";
  } else if (labState.isPlaying && labState.mode === "cancellation" && Math.abs(labState.values.amplitudeA - labState.values.amplitudeB) < 0.01) {
    dom.audioState.textContent = "Null";
  } else {
    dom.audioState.textContent = labState.isPlaying ? "Running" : "Idle";
  }
  dom.playToggle.textContent = labState.isPlaying ? "Stop Audio" : "Start Audio";
}

function setMode(mode) {
  labState.mode = mode;
  syncControls();
  if (labState.audioReady) {
    syncAudio();
  }
  updateAudioUi();
}

function setView(view) {
  labState.view = view;
  updateViewButtons();
}

function applyPreset(name) {
  const preset = presets[name];
  if (!preset) {
    return;
  }

  const nextValues = { ...preset };
  if (nextValues.keepFrequency) {
    nextValues.frequency = labState.values.frequency;
    delete nextValues.keepFrequency;
  }

  Object.assign(labState.values, nextValues);
  syncControls();
  if (labState.audioReady) {
    syncAudio();
  }
  updateAudioUi();
}

function resetState() {
  labState.mode = "standing";
  applyPreset("fundamental");
}

function draw() {
  const width = dom.canvas.clientWidth;
  const height = dom.canvas.clientHeight;
  const centerY = height * 0.5;
  const usableWidth = width - (waveConfig.canvasPadding * 2);
  const phaseRadians = getEffectivePhaseRadians();
  const k = getWaveNumber();
  const frequencyForMotion = Math.max(labState.values.frequency, 0.0001);
  const omega = Math.PI * 2 * (frequencyForMotion / 220) * labState.values.animationSpeed;
  const amplitudeScale = height * 0.18;

  labState.timeSeconds += 0.016;

  ctx.clearRect(0, 0, width, height);
  if (labState.view === "spiral") {
    drawSpiralBackdrop(width, height);
  } else {
    drawBackdrop(width, height, centerY);
  }

  const pointsA = [];
  const pointsB = [];
  const pointsSum = [];
  const nodePoints = [];
  const antinodePoints = [];

  for (let i = 0; i <= waveConfig.samples; i += 1) {
    const progress = i / waveConfig.samples;
    const x = waveConfig.canvasPadding + (usableWidth * progress);
    const relativeX = x - waveConfig.canvasPadding;

    const yA = labState.values.amplitudeA * Math.sin((k * relativeX) - (omega * labState.timeSeconds));
    const yB = labState.mode === "standing"
      ? labState.values.amplitudeB * Math.sin((k * relativeX) + (omega * labState.timeSeconds) + phaseRadians)
      : labState.values.amplitudeB * Math.sin((k * relativeX) - (omega * labState.timeSeconds) + phaseRadians);

    const ySum = yA + yB;
    const envelope = calculateEnvelope(relativeX, phaseRadians);

    pointsA.push([x, centerY - (yA * amplitudeScale)]);
    pointsB.push([x, centerY - (yB * amplitudeScale)]);
    pointsSum.push([x, centerY - (ySum * amplitudeScale)]);

    if (labState.mode === "standing") {
      if (envelope <= 0.085) {
        nodePoints.push([x, centerY]);
      } else if (envelope >= (labState.values.amplitudeA + labState.values.amplitudeB) * 0.88) {
        antinodePoints.push([x, centerY - (ySum * amplitudeScale)]);
      }
    }
  }

  if (labState.view === "spiral") {
    const spiralConfig = getSpiralConfig(width, height);
    if (labState.mode === "standing") {
      drawSpiralEnvelope(phaseRadians, amplitudeScale, spiralConfig);
    }
    drawSpiralWave(pointsA, "rgba(118, 221, 255, 0.82)", 1.5, amplitudeScale, spiralConfig);
    drawSpiralWave(pointsB, "rgba(255, 174, 114, 0.72)", 1.5, amplitudeScale, spiralConfig);
    drawSpiralWave(pointsSum, "rgba(248, 247, 255, 0.96)", 2.8, amplitudeScale, spiralConfig);
    drawSpiralMarkers(nodePoints, "#8fffcf", 3.6, spiralConfig);
    drawSpiralMarkers(antinodePoints, "rgba(181, 201, 255, 0.82)", 2.6, spiralConfig);
  } else {
    if (labState.mode === "standing") {
      drawEnvelope(centerY, phaseRadians, usableWidth, amplitudeScale);
    }
    drawWave(pointsA, "rgba(118, 221, 255, 0.82)", 1.6);
    drawWave(pointsB, "rgba(255, 174, 114, 0.75)", 1.6);
    drawWave(pointsSum, "rgba(248, 247, 255, 0.96)", 3.1);
    drawMarkers(nodePoints, "#8fffcf", 4);
    drawMarkers(antinodePoints, "rgba(181, 201, 255, 0.82)", 3);
  }

  labState.animationFrame = requestAnimationFrame(draw);
}

function drawBackdrop(width, height, centerY) {
  const gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, "rgba(11, 20, 36, 0.96)");
  gradient.addColorStop(1, "rgba(3, 9, 18, 1)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(255, 255, 255, 0.06)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(waveConfig.canvasPadding, centerY);
  ctx.lineTo(width - waveConfig.canvasPadding, centerY);
  ctx.stroke();

  for (let i = 1; i <= 4; i += 1) {
    const y = (height / 5) * i;
    ctx.beginPath();
    ctx.moveTo(waveConfig.canvasPadding, y);
    ctx.lineTo(width - waveConfig.canvasPadding, y);
    ctx.stroke();
  }
}

function drawSpiralBackdrop(width, height) {
  const gradient = ctx.createRadialGradient(width * 0.5, height * 0.5, 20, width * 0.5, height * 0.5, Math.max(width, height) * 0.56);
  gradient.addColorStop(0, "rgba(14, 26, 46, 0.98)");
  gradient.addColorStop(1, "rgba(3, 9, 18, 1)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);

  const spiral = getSpiralConfig(width, height);
  ctx.strokeStyle = "rgba(255, 255, 255, 0.055)";
  ctx.lineWidth = 1;

  for (let ring = 0.18; ring <= 1; ring += 0.18) {
    ctx.beginPath();
    for (let i = 0; i <= 320; i += 1) {
      const t = i / 320;
      const point = getSpiralPoint(t, spiral, ring);
      if (i === 0) {
        ctx.moveTo(point.x, point.y);
      } else {
        ctx.lineTo(point.x, point.y);
      }
    }
    ctx.stroke();
  }
}

function drawWave(points, color, lineWidth) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;
  points.forEach(([x, y], index) => {
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  ctx.stroke();
}

function drawEnvelope(centerY, phaseRadians, usableWidth, amplitudeScale) {
  const upper = [];
  const lower = [];

  for (let i = 0; i <= waveConfig.samples; i += 1) {
    const progress = i / waveConfig.samples;
    const x = waveConfig.canvasPadding + (usableWidth * progress);
    const relativeX = x - waveConfig.canvasPadding;
    const envelope = calculateEnvelope(relativeX, phaseRadians);
    upper.push([x, centerY - (envelope * amplitudeScale)]);
    lower.push([x, centerY + (envelope * amplitudeScale)]);
  }

  ctx.setLineDash([8, 10]);
  drawWave(upper, "rgba(143, 255, 207, 0.22)", 1.4);
  drawWave(lower, "rgba(143, 255, 207, 0.22)", 1.4);
  ctx.setLineDash([]);
}

function getSpiralConfig(width, height) {
  const minRadius = Math.min(width, height) * 0.02;
  const maxRadius = Math.min(width, height) * 0.43;
  const turns = 7.25;

  return {
    centerX: width * 0.5,
    centerY: height * 0.53,
    minRadius,
    maxRadius,
    turns,
    growth: Math.log(maxRadius / minRadius)
  };
}

function getSpiralPoint(progress, spiral, radialScale = 1) {
  const angle = (-Math.PI * 0.5) + (progress * Math.PI * 2 * spiral.turns);
  const radius = (spiral.minRadius * Math.exp(spiral.growth * progress) * radialScale);
  return {
    x: spiral.centerX + Math.cos(angle) * radius,
    y: spiral.centerY + Math.sin(angle) * radius,
    angle,
    radius
  };
}

function drawSpiralWave(points, color, lineWidth, amplitudeScale, spiral) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;

  points.forEach(([, y], index) => {
    const progress = 1 - (index / waveConfig.samples);
    const base = getSpiralPoint(progress, spiral);
    const verticalOffset = spiral.maxRadius > 0 ? ((spiral.centerY - y) / amplitudeScale) * (amplitudeScale * 0.1) : 0;
    const normalAngle = base.angle + (Math.PI / 2);
    const px = base.x + Math.cos(normalAngle) * verticalOffset;
    const py = base.y + Math.sin(normalAngle) * verticalOffset;

    if (index === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  });

  ctx.stroke();
}

function drawSpiralEnvelope(phaseRadians, amplitudeScale, spiral) {
  const upper = [];
  const lower = [];

  for (let i = 0; i <= waveConfig.samples; i += 1) {
    const progress = i / waveConfig.samples;
    const x = progress * (dom.canvas.clientWidth - (waveConfig.canvasPadding * 2));
    const envelope = calculateEnvelope(x, phaseRadians);
    upper.push(envelope);
    lower.push(-envelope);
  }

  ctx.setLineDash([8, 10]);
  drawSpiralEnvelopeLine(upper, "rgba(143, 255, 207, 0.22)", 1.2, amplitudeScale, spiral);
  drawSpiralEnvelopeLine(lower, "rgba(143, 255, 207, 0.22)", 1.2, amplitudeScale, spiral);
  ctx.setLineDash([]);
}

function drawSpiralEnvelopeLine(envelopes, color, lineWidth, amplitudeScale, spiral) {
  ctx.beginPath();
  ctx.strokeStyle = color;
  ctx.lineWidth = lineWidth;

  envelopes.forEach((value, index) => {
    const progress = 1 - (index / waveConfig.samples);
    const base = getSpiralPoint(progress, spiral);
    const normalAngle = base.angle + (Math.PI / 2);
    const offset = value * (amplitudeScale * 0.1);
    const px = base.x + Math.cos(normalAngle) * offset;
    const py = base.y + Math.sin(normalAngle) * offset;

    if (index === 0) {
      ctx.moveTo(px, py);
    } else {
      ctx.lineTo(px, py);
    }
  });

  ctx.stroke();
}

function drawSpiralMarkers(points, color, radius, spiral) {
  ctx.fillStyle = color;

  points.forEach(([x, y], index) => {
    if (index % 10 !== 0) {
      return;
    }

    const normalized = (x - waveConfig.canvasPadding) / (dom.canvas.clientWidth - (waveConfig.canvasPadding * 2));
    const clamped = 1 - clamp(normalized, 0, 1);
    const base = getSpiralPoint(clamped, spiral);
    const offset = (spiral.centerY - y) * 0.12;
    const normalAngle = base.angle + (Math.PI / 2);
    const px = base.x + Math.cos(normalAngle) * offset;
    const py = base.y + Math.sin(normalAngle) * offset;

    ctx.beginPath();
    ctx.arc(px, py, radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function drawMarkers(points, color, radius) {
  ctx.fillStyle = color;
  points.forEach(([x, y], index) => {
    if (index % 10 !== 0) {
      return;
    }
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  });
}

function resizeCanvas() {
  const displayWidth = dom.canvas.clientWidth;
  const displayHeight = Math.round(displayWidth * 0.5625);
  const deviceRatio = window.devicePixelRatio || 1;
  dom.canvas.width = Math.round(displayWidth * deviceRatio);
  dom.canvas.height = Math.round(displayHeight * deviceRatio);
  ctx.setTransform(deviceRatio, 0, 0, deviceRatio, 0, 0);
}

function bindEvents() {
  const commitInputState = () => {
    readInputs();
    updateAudioUi();
  };

  Object.entries(dom.inputs).forEach(([key, input]) => {
    input.addEventListener("change", commitInputState);
    input.addEventListener("blur", () => {
      commitInputState();
      dom.displays[key].classList.remove("is-hidden");
      input.classList.add("is-hidden");
      input.value = formatInputValue(key, labState.values[key]);
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        input.blur();
      }
    });
  });

  Object.entries(dom.ranges).forEach(([key, range]) => {
    range.addEventListener("input", () => {
      readRangeValue(key);
      updateAudioUi();
    });
  });

  Object.entries(dom.displays).forEach(([key, display]) => {
    display.addEventListener("click", () => {
      display.classList.add("is-hidden");
      dom.inputs[key].classList.remove("is-hidden");
      dom.inputs[key].focus();
      dom.inputs[key].select();
    });
  });

  dom.modeButtons.forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.mode));
  });

  dom.viewButtons.forEach((button) => {
    button.addEventListener("click", () => setView(button.dataset.view));
  });

  dom.playToggle.addEventListener("click", () => {
    toggleAudio().catch(() => {
      dom.audioState.textContent = "Audio unavailable";
    });
  });

  dom.resetButton.addEventListener("click", resetState);
  dom.presetButtons.forEach((button) => {
    button.addEventListener("click", () => applyPreset(button.dataset.preset));
  });

  window.addEventListener("resize", resizeCanvas);
}

function init() {
  syncControls();
  bindEvents();
  resizeCanvas();
  updateAudioUi();
  draw();
}

init();
