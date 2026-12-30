import { STATIONS, WALK_TRANSITIONS, FULL_TOUR_VIDEO, ATMOSPHERES, RITUAL_CATALOG } from './spa-data.js';
import { SpaAudioEngine } from './spa-audio.js';

const appEl = document.querySelector('#spa-app');
const stageEl = document.querySelector('#stage');
const videoRig = document.querySelector('#video-rig');
const posterBackdrop = document.querySelector('#poster-backdrop');
const vidA = document.querySelector('#vid-a');
const vidB = document.querySelector('#vid-b');
const vidTour = document.querySelector('#vid-tour');
const lanternEl = document.querySelector('#lantern');

const preloaderEl = document.querySelector('#preloader');
const preloaderStatus = document.querySelector('#preloader-status');
const preloaderBar = document.querySelector('#preloader-bar');
const preloaderFill = document.querySelector('#preloader-fill');
const preloaderPct = document.querySelector('#preloader-pct');

const roomPresenceEl = document.querySelector('#room-presence');
const presenceKickerEl = document.querySelector('#presence-kicker');
const presenceTitleEl = document.querySelector('#presence-title');
const presenceSubEl = document.querySelector('#presence-sub');

const kineticTextEl = document.querySelector('#kinetic-text');
const kineticPctEl = document.querySelector('#kinetic-pct');
const markersLayer = document.querySelector('#spatial-markers');

const crumbIndexEl = document.querySelector('#crumb-index');
const crumbNameEl = document.querySelector('#crumb-name');
const minimapTagEl = document.querySelector('#minimap-room-tag');
const mapTravelerEl = document.querySelector('#map-traveler');
const mapFovEl = document.querySelector('#map-fov');

const tourScrubber = document.querySelector('#tour-scrubber');
const scrubberLabelEl = document.querySelector('#scrubber-label');
const scrubberTimeEl = document.querySelector('#scrubber-time');
const tourToggleBtn = document.querySelector('#tour-toggle-btn');
const tourToggleLabel = document.querySelector('#tour-toggle-label');

const audioToggleBtn = document.querySelector('#audio-toggle');
const pureViewBtn = document.querySelector('#pure-view-btn');
const exitPureBtn = document.querySelector('#exit-pure-btn');

const spotWhisperEl = document.querySelector('#spot-whisper');
const whisperTitleEl = document.querySelector('#whisper-title');
const whisperTextEl = document.querySelector('#whisper-text');
const whisperAddBtn = document.querySelector('#whisper-add');
const whisperCloseBtn = document.querySelector('#whisper-close');

const ritualOpenBtn = document.querySelector('#ritual-open-btn');
const ritualCloseBtn = document.querySelector('#ritual-close-btn');
const ritualDrawer = document.querySelector('#ritual-drawer');
const ritualListEl = document.querySelector('#ritual-list');
const ritualCountEl = document.querySelector('#ritual-count');
const ritualDurationEl = document.querySelector('#ritual-duration');
const ritualPriceEl = document.querySelector('#ritual-price');
const ritualForm = document.querySelector('#ritual-form');
const bookingDateInput = document.querySelector('#booking-date');
const bookingConfirmEl = document.querySelector('#booking-confirm');

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const audio = new SpaAudioEngine();

if (bookingDateInput) {
  const tomorrow = new Date(Date.now() + 86400000);
  bookingDateInput.value = tomorrow.toISOString().slice(0, 10);
}

// ============================================================================
// STATE & BLOB CACHE FOR ZERO-FLICKER DOUBLE-BUFFERED 1080P VIDEO PLAYBACK
// ============================================================================

const videos = [vidA, vidB];
let activeSlot = 0;
let currentStationIdx = 0;
let isWalking = false;
let walkQueue = [];
let continuousAutoWalk = false;
let isScrubMode = false;
let activeWalkFrom = 0;
let activeWalkTo = 0;
let presenceSettleTimer = null;

const blobCache = new Map();
const blobPromises = new Map();

const selectedRituals = new Set(['percorso-vasche']);
let activeWhisperRitualId = null;

// Live floorplan & 3D perspective rig state
const mapState = { x: STATIONS[0].mapPos.x, y: STATIONS[0].mapPos.y, angle: STATIONS[0].mapPos.angle };
const mapTarget = { x: STATIONS[0].mapPos.x, y: STATIONS[0].mapPos.y, angle: STATIONS[0].mapPos.angle };
const pointerTarget = { x: 0, y: 0 };
const pointerSmooth = { x: 0, y: 0 };

function setPreloadProgress(pct, label) {
  const clamped = Math.max(0, Math.min(100, Math.round(pct)));
  preloaderFill.style.width = `${clamped}%`;
  preloaderPct.textContent = `${clamped}%`;
  preloaderBar.setAttribute('aria-valuenow', String(clamped));
  if (label) preloaderStatus.textContent = label;
}

async function preloadVideoBlob(url) {
  if (blobCache.has(url)) return blobCache.get(url);
  if (blobPromises.has(url)) return blobPromises.get(url);

  const p = (async () => {
    const res = await fetch(url, { cache: 'force-cache' });
    if (!res.ok) throw new Error(`Impossibile caricare ${url}`);
    const blob = await res.blob();
    const objUrl = URL.createObjectURL(blob);
    blobCache.set(url, objUrl);
    return objUrl;
  })();

  blobPromises.set(url, p);
  return p;
}

function waitVideoReady(videoEl) {
  return new Promise((resolve, reject) => {
    if (videoEl.readyState >= 3) {
      resolve();
      return;
    }
    const onReady = () => {
      cleanup();
      resolve();
    };
    const onErr = () => {
      cleanup();
      reject(videoEl.error || new Error('Errore decodifica video'));
    };
    const cleanup = () => {
      videoEl.removeEventListener('canplay', onReady);
      videoEl.removeEventListener('loadeddata', onReady);
      videoEl.removeEventListener('error', onErr);
    };
    videoEl.addEventListener('canplay', onReady, { once: true });
    videoEl.addEventListener('loadeddata', onReady, { once: true });
    videoEl.addEventListener('error', onErr, { once: true });
  });
}

// ============================================================================
// SEAMLESS DOUBLE-BUFFERED VIDEO ENGINE (Walk Clips + Living Ambient Loops!)
// ============================================================================

async function swapToVideo(url, { loop = false, playbackRate = 1.0 } = {}) {
  const nextSlot = 1 - activeSlot;
  const incoming = videos[nextSlot];
  const outgoing = videos[activeSlot];

  const resolvedSrc = blobCache.get(url) || url;
  incoming.pause();
  incoming.loop = loop;
  incoming.src = resolvedSrc;
  incoming.load();
  await waitVideoReady(incoming);

  incoming.currentTime = 0;
  incoming.playbackRate = playbackRate;
  await incoming.play().catch(() => {});

  // Exit scrub mode if active
  if (isScrubMode) {
    isScrubMode = false;
    vidTour.classList.remove('is-active');
    vidTour.pause();
  }

  incoming.classList.add('is-active');
  outgoing.classList.remove('is-active');
  setTimeout(() => {
    if (!outgoing.classList.contains('is-active')) {
      outgoing.pause();
    }
  }, 260);

  activeSlot = nextSlot;
  return incoming;
}

function computeShortestStationPath(fromIdx, toIdx) {
  if (fromIdx === toIdx) return [];
  const n = STATIONS.length;
  const fwdSteps = (toIdx - fromIdx + n) % n;
  const bwdSteps = (fromIdx - toIdx + n) % n;

  const path = [];
  if (fwdSteps <= bwdSteps) {
    let cur = fromIdx;
    for (let i = 0; i < fwdSteps; i++) {
      cur = (cur + 1) % n;
      path.push(cur);
    }
  } else {
    let cur = fromIdx;
    for (let i = 0; i < bwdSteps; i++) {
      cur = (cur - 1 + n) % n;
      path.push(cur);
    }
  }
  return path;
}

async function walkToStation(targetIdx) {
  const n = STATIONS.length;
  const normalizedTarget = ((targetIdx % n) + n) % n;

  if (isScrubMode) {
    isScrubMode = false;
    vidTour.classList.remove('is-active');
    vidTour.pause();
  }

  if (isWalking) {
    // Re-route cleanly from the destination of the current step
    walkQueue = computeShortestStationPath(activeWalkTo, normalizedTarget);
    return;
  }

  if (normalizedTarget === currentStationIdx) return;
  walkQueue = computeShortestStationPath(currentStationIdx, normalizedTarget);
  processWalkQueue();
}

async function processWalkQueue() {
  if (isWalking || walkQueue.length === 0) return;

  isWalking = true;
  hideWhisperCard();

  while (walkQueue.length > 0) {
    const nextIdx = walkQueue.shift();
    const fromStation = STATIONS[currentStationIdx];
    const toStation = STATIONS[nextIdx];
    const key = `${fromStation.id}->${toStation.id}`;
    const trans = WALK_TRANSITIONS[key];

    activeWalkFrom = currentStationIdx;
    activeWalkTo = nextIdx;

    if (reducedMotion || !trans) {
      currentStationIdx = nextIdx;
      posterBackdrop.style.backgroundImage = `url('${toStation.poster}')`;
      syncStationUI(currentStationIdx);
      continue;
    }

    // Trigger choreographed directional UI exit!
    appEl.dataset.walkVector = trans.vector;
    appEl.dataset.walkState = 'walking';
    kineticTextEl.textContent = trans.label;
    kineticPctEl.textContent = '0%';
    scrubberLabelEl.textContent = trans.label.toUpperCase();

    // Slightly brisker walk if traversing multiple rooms in one queue
    const rate = walkQueue.length > 0 ? 1.28 : 1.0;

    // Preload target station's living idle loop in parallel while walking!
    preloadVideoBlob(toStation.idleVideo).catch(() => {});
    if (walkQueue.length > 0) {
      const afterStation = STATIONS[walkQueue[0]];
      const nextTrans = WALK_TRANSITIONS[`${toStation.id}->${afterStation.id}`];
      if (nextTrans) preloadVideoBlob(nextTrans.video).catch(() => {});
    }

    try {
      const walkVid = await swapToVideo(trans.video, { loop: false, playbackRate: rate });
      posterBackdrop.style.backgroundImage = `url('${toStation.poster}')`;
      audio.setRoom(toStation.audioRoom);

      // Track live walk progress at 60fps for kinetic pill, scrubber & SVG floorplan traveler!
      await new Promise((resolve) => {
        let rafId = 0;
        const onEnded = () => {
          cancelAnimationFrame(rafId);
          resolve();
        };
        const track = () => {
          const dur = Number.isFinite(walkVid.duration) && walkVid.duration > 0 ? walkVid.duration : 6;
          const t = Math.min(1, walkVid.currentTime / dur);
          kineticPctEl.textContent = `${Math.round(t * 100)}%`;

          // Interpolate traveler dot & FOV cone along the floorplan segment
          mapTarget.x = fromStation.mapPos.x + (toStation.mapPos.x - fromStation.mapPos.x) * t;
          mapTarget.y = fromStation.mapPos.y + (toStation.mapPos.y - fromStation.mapPos.y) * t;
          let dAngle = toStation.mapPos.angle - fromStation.mapPos.angle;
          if (dAngle > 180) dAngle -= 360;
          if (dAngle < -180) dAngle += 360;
          mapTarget.angle = fromStation.mapPos.angle + dAngle * t;

          // Update scrubber smoothly along the 5-station ring
          const ringProg = ((activeWalkFrom + (nextIdx - activeWalkFrom) * t + STATIONS.length) % STATIONS.length) / STATIONS.length;
          tourScrubber.value = String(Math.round(ringProg * 1000));

          if (!walkVid.ended) {
            rafId = requestAnimationFrame(track);
          } else {
            resolve();
          }
        };
        walkVid.addEventListener('ended', onEnded, { once: true });
        rafId = requestAnimationFrame(track);
      });
    } catch (err) {
      console.warn('Walk transition fallback:', err);
    }

    currentStationIdx = nextIdx;
    syncStationUI(currentStationIdx);

    // If continuous auto-walk mode is active and queue is empty, pause 3.8s to admire the living room loop then walk to next!
    if (walkQueue.length === 0) {
      const arrivedStation = STATIONS[currentStationIdx];
      await swapToVideo(arrivedStation.idleVideo, { loop: true, playbackRate: 1.0 }).catch(() => {});
      appEl.dataset.walkState = 'idle';
      scrubberLabelEl.textContent = 'PASSEGGIATA INTERATTIVA';
    }
  }

  isWalking = false;

  // Background-preload adjacent forward & backward walk clips from current station
  preloadNeighbors(currentStationIdx);
}

function preloadNeighbors(idx) {
  const n = STATIONS.length;
  const cur = STATIONS[idx];
  const next = STATIONS[(idx + 1) % n];
  const prev = STATIONS[(idx - 1 + n) % n];
  const fwd = WALK_TRANSITIONS[`${cur.id}->${next.id}`];
  const bwd = WALK_TRANSITIONS[`${cur.id}->${prev.id}`];
  if (fwd) preloadVideoBlob(fwd.video).catch(() => {});
  if (bwd) preloadVideoBlob(bwd.video).catch(() => {});
  preloadVideoBlob(next.idleVideo).catch(() => {});
}

// ============================================================================
// UI CHOREOGRAPHY, IN-WORLD 16:9 COVER PORTALS & SCRUBBABLE TOUR FILM
// ============================================================================

let activePinItems = [];

function positionSpatialPins() {
  if (!activePinItems.length) return;
  const vw = stageEl.clientWidth || window.innerWidth;
  const vh = stageEl.clientHeight || window.innerHeight;

  // Compute exact 16:9 object-fit: cover rectangle inside viewport
  const videoAspect = 16 / 9;
  const screenAspect = vw / vh;
  let fitW = vw;
  let fitH = vh;
  let offX = 0;
  let offY = 0;

  if (screenAspect > videoAspect) {
    fitW = vw;
    fitH = vw / videoAspect;
    offY = (vh - fitH) * 0.5;
  } else {
    fitH = vh;
    fitW = vh * videoAspect;
    offX = (vw - fitW) * 0.5;
  }

  for (const item of activePinItems) {
    const rawX = offX + (item.portal.x / 100) * fitW;
    const rawY = offY + (item.portal.y / 100) * fitH;
    const sx = Math.max(36, Math.min(vw - 36, rawX));
    const sy = Math.max(64, Math.min(vh - 118, rawY));
    const alignLeft = sx > vw * 0.66;

    item.el.classList.toggle('align-left', alignLeft);
    const anchorX = alignLeft ? 'calc(-100% + 22px)' : '-22px';
    item.el.style.setProperty('--px', `${sx.toFixed(1)}px`);
    item.el.style.setProperty('--py', `${sy.toFixed(1)}px`);
    item.el.style.setProperty('--ax', anchorX);
    item.el.style.transform = `translate3d(${sx.toFixed(1)}px, ${sy.toFixed(1)}px, 0) translate(${anchorX}, -50%)`;
  }
}

function rebuildSpatialPins(station) {
  markersLayer.innerHTML = '';
  activePinItems = station.portals.map((portal) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `spatial-pin ${portal.kind === 'walk' ? 'is-walk' : 'is-spot'}`;
    const arrow =
      portal.dir === 'left' ? '↖' : portal.dir === 'right' ? '↗' : portal.dir === 'back' ? '↩' : '↑';

    btn.innerHTML =
      portal.kind === 'walk'
        ? `<span class="pin-ring"><span class="pin-core" aria-hidden="true">${arrow}</span></span>
           <span class="pin-tag">
             <span class="pin-sub">${portal.hint}</span>
             <span class="pin-title">${portal.label}</span>
           </span>`
        : `<span class="pin-ring"><span class="pin-core" aria-hidden="true"></span></span>
           <span class="pin-tag">
             <span class="pin-title">${portal.label}</span>
           </span>`;

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      stopContinuousWalk();
      if (portal.kind === 'walk') {
        const tIdx = STATIONS.findIndex((s) => s.id === portal.targetId);
        if (tIdx >= 0) walkToStation(tIdx);
      } else {
        showWhisperCard(portal);
      }
    });

    markersLayer.appendChild(btn);
    return { el: btn, portal };
  });

  positionSpatialPins();
}

function syncStationUI(idx) {
  const st = STATIONS[idx];
  appEl.dataset.station = st.id;
  if (window.parent !== window) {
    window.parent.postMessage({ source: 'spa-guide', station: st.id }, '*');
  }

  crumbIndexEl.textContent = `${st.indexLabel} / 05`;
  crumbNameEl.textContent = st.name;
  minimapTagEl.textContent = `TAPPA ${st.indexLabel}`;
  scrubberTimeEl.textContent = `${st.indexLabel} / 05`;

  if (!isWalking && !isScrubMode) {
    tourScrubber.value = String(Math.round((idx / (STATIONS.length - 1)) * 1000));
  }

  presenceKickerEl.textContent = `${st.indexLabel} / 05 · ${st.kicker}`;
  presenceTitleEl.textContent = st.name;
  presenceSubEl.textContent = st.subtitle;
  roomPresenceEl.classList.remove('is-settled');
  if (presenceSettleTimer) clearTimeout(presenceSettleTimer);
  presenceSettleTimer = setTimeout(() => {
    roomPresenceEl.classList.add('is-settled');
  }, 3600);

  mapTarget.x = st.mapPos.x;
  mapTarget.y = st.mapPos.y;
  mapTarget.angle = st.mapPos.angle;

  document.querySelectorAll('[data-station-btn]').forEach((btn) => {
    const active = btn.dataset.stationBtn === st.id;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  });

  document.querySelectorAll('[data-map-station]').forEach((node) => {
    node.classList.toggle('active', node.dataset.mapStation === st.id);
  });

  audio.setRoom(st.audioRoom);
  rebuildSpatialPins(st);
}

// ============================================================================
// INTERACTIVE FULL-TOUR FILM SCRUBBING & CONTINUOUS AUTO-WALK
// ============================================================================

let tourReady = false;
async function ensureTourVideoReady() {
  if (tourReady) return;
  const src = await preloadVideoBlob(FULL_TOUR_VIDEO).catch(() => FULL_TOUR_VIDEO);
  vidTour.src = src;
  vidTour.load();
  await waitVideoReady(vidTour);
  tourReady = true;
}

tourScrubber.addEventListener('input', async () => {
  stopContinuousWalk();
  walkQueue = [];
  isWalking = false;

  await ensureTourVideoReady().catch(() => {});
  if (!tourReady) return;

  if (!isScrubMode) {
    isScrubMode = true;
    appEl.dataset.walkState = 'tour';
    vidTour.pause();
    vidTour.classList.add('is-active');
    videos[0].classList.remove('is-active');
    videos[1].classList.remove('is-active');
    scrubberLabelEl.textContent = 'SCRUBBING FILM PASSEGGIATA';
  }

  const norm = Number(tourScrubber.value) / 1000;
  const dur = Number.isFinite(vidTour.duration) && vidTour.duration > 0 ? vidTour.duration : 42;
  vidTour.currentTime = Math.max(0, Math.min(dur - 0.05, norm * dur));

  // Map normalized film progress [0..1] to the closest station for live UI & floorplan sync!
  const exactIdx = norm * STATIONS.length;
  const sIdx = Math.min(STATIONS.length - 1, Math.floor(exactIdx));
  const nextIdx = (sIdx + 1) % STATIONS.length;
  const frac = exactIdx - Math.floor(exactIdx);

  mapTarget.x = STATIONS[sIdx].mapPos.x + (STATIONS[nextIdx].mapPos.x - STATIONS[sIdx].mapPos.x) * frac;
  mapTarget.y = STATIONS[sIdx].mapPos.y + (STATIONS[nextIdx].mapPos.y - STATIONS[sIdx].mapPos.y) * frac;
  mapTarget.angle = STATIONS[sIdx].mapPos.angle;

  if (sIdx !== currentStationIdx) {
    currentStationIdx = sIdx;
    syncStationUI(currentStationIdx);
  }
  scrubberTimeEl.textContent = `${Math.round(norm * 100)}%`;
});

// Resume living ambient room loop smoothly 1.2s after releasing the scrubber!
let scrubReleaseTimer = null;
tourScrubber.addEventListener('change', () => {
  if (scrubReleaseTimer) clearTimeout(scrubReleaseTimer);
  scrubReleaseTimer = setTimeout(async () => {
    if (!isScrubMode) return;
    const st = STATIONS[currentStationIdx];
    await swapToVideo(st.idleVideo, { loop: true }).catch(() => {});
    appEl.dataset.walkState = 'idle';
    scrubberLabelEl.textContent = 'PASSEGGIATA INTERATTIVA';
    syncStationUI(currentStationIdx);
  }, 1100);
});

// Continuous Guided Walk Mode ("Passeggiata continua")
let autoWalkLoopTimer = null;
function startContinuousWalk() {
  continuousAutoWalk = true;
  tourToggleBtn.setAttribute('aria-pressed', 'true');
  tourToggleLabel.textContent = 'In cammino · Pausa';

  const stepNext = () => {
    if (!continuousAutoWalk) return;
    if (!isWalking) {
      walkToStation((currentStationIdx + 1) % STATIONS.length);
    }
    autoWalkLoopTimer = setTimeout(stepNext, 9400);
  };
  stepNext();
}

function stopContinuousWalk() {
  continuousAutoWalk = false;
  if (autoWalkLoopTimer) clearTimeout(autoWalkLoopTimer);
  tourToggleBtn.setAttribute('aria-pressed', 'false');
  tourToggleLabel.textContent = 'Passeggiata continua';
}

tourToggleBtn.addEventListener('click', () => {
  if (continuousAutoWalk) stopContinuousWalk();
  else startContinuousWalk();
});

// ============================================================================
// GESTURES: Wheel Walk, Touch Swipe, Keyboard, Cursor 3D Tilt & Lantern
// ============================================================================

let wheelAcc = 0;
let lastWheelTime = 0;

window.addEventListener(
  'wheel',
  (e) => {
    if (e.ctrlKey || !ritualDrawer.hidden) return;
    e.preventDefault();
    stopContinuousWalk();
    const now = performance.now();
    const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (now - lastWheelTime > 260 || Math.sign(wheelAcc) !== Math.sign(delta)) {
      wheelAcc = 0;
    }
    lastWheelTime = now;
    wheelAcc += delta * (e.deltaMode === 0 ? 1 : 18);

    if (Math.abs(wheelAcc) >= 62 && !isWalking) {
      const dir = wheelAcc > 0 ? 1 : -1;
      wheelAcc = 0;
      walkToStation(currentStationIdx + dir);
    }
  },
  { passive: false }
);

let touchStartPt = null;
stageEl.addEventListener(
  'touchstart',
  (e) => {
    touchStartPt = e.touches[0] ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
  },
  { passive: true }
);

stageEl.addEventListener(
  'touchend',
  (e) => {
    if (!touchStartPt || !e.changedTouches[0]) return;
    const dx = e.changedTouches[0].clientX - touchStartPt.x;
    const dy = e.changedTouches[0].clientY - touchStartPt.y;
    touchStartPt = null;
    if (Math.hypot(dx, dy) < 44) return;
    stopContinuousWalk();
    const forward = Math.abs(dy) >= Math.abs(dx) ? dy < 0 : dx < 0;
    walkToStation(currentStationIdx + (forward ? 1 : -1));
  },
  { passive: true }
);

window.addEventListener('pointermove', (e) => {
  pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
  pointerTarget.y = (e.clientY / window.innerHeight) * 2 - 1;
  if (e.pointerType !== 'touch') {
    lanternEl.style.setProperty('--lx', `${e.clientX}px`);
    lanternEl.style.setProperty('--ly', `${e.clientY}px`);
    lanternEl.classList.add('is-lit');
  }
});

document.documentElement.addEventListener('pointerleave', () => {
  lanternEl.classList.remove('is-lit');
  pointerTarget.x = 0;
  pointerTarget.y = 0;
});

window.addEventListener('keydown', (e) => {
  if (e.target.matches('input, select, textarea')) return;
  if (e.key === 'Escape') {
    if (!ritualDrawer.hidden) toggleRitualDrawer(false);
    else if (appEl.classList.contains('pure-view')) togglePureView(false);
    else if (!spotWhisperEl.hidden) hideWhisperCard();
    return;
  }
  if (e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
    e.preventDefault();
    stopContinuousWalk();
    walkToStation(currentStationIdx + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
    e.preventDefault();
    stopContinuousWalk();
    walkToStation(currentStationIdx - 1);
  }
});

window.addEventListener('resize', positionSpatialPins);

// ============================================================================
// HUD BUTTONS, ATMOSPHERE, AUDIO, WHISPER CARD & RITUAL DRAWER
// ============================================================================

document.querySelector('#brand-home').addEventListener('click', () => {
  stopContinuousWalk();
  walkToStation(0);
});

document.querySelector('#prev-station').addEventListener('click', () => {
  stopContinuousWalk();
  walkToStation(currentStationIdx - 1);
});

document.querySelector('#next-station').addEventListener('click', () => {
  stopContinuousWalk();
  walkToStation(currentStationIdx + 1);
});

document.querySelectorAll('[data-station-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    stopContinuousWalk();
    const idx = STATIONS.findIndex((s) => s.id === btn.dataset.stationBtn);
    if (idx >= 0) walkToStation(idx);
  });
});

document.querySelectorAll('[data-map-station]').forEach((node) => {
  const go = () => {
    stopContinuousWalk();
    const idx = STATIONS.findIndex((s) => s.id === node.dataset.mapStation);
    if (idx >= 0) walkToStation(idx);
  };
  node.addEventListener('click', go);
  node.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      go();
    }
  });
});

function applyAtmosphere(atmoId) {
  const atmo = ATMOSPHERES[atmoId] || ATMOSPHERES.morning;
  appEl.dataset.atmosphere = atmo.id;
  appEl.style.setProperty('--video-filter', atmo.videoFilter);
  appEl.style.setProperty('--atmo-gradient', atmo.overlayGradient);
  document.querySelectorAll('[data-atmo]').forEach((b) => {
    const active = b.dataset.atmo === atmo.id;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

document.querySelectorAll('[data-atmo]').forEach((btn) => {
  btn.addEventListener('click', () => applyAtmosphere(btn.dataset.atmo));
});

audioToggleBtn.addEventListener('click', () => {
  const on = audio.toggle();
  audioToggleBtn.setAttribute('aria-pressed', String(on));
});

function togglePureView(force) {
  const active = typeof force === 'boolean' ? force : !appEl.classList.contains('pure-view');
  appEl.classList.toggle('pure-view', active);
  pureViewBtn.setAttribute('aria-pressed', String(active));
  exitPureBtn.hidden = !active;
}
pureViewBtn.addEventListener('click', () => togglePureView());
exitPureBtn.addEventListener('click', () => togglePureView(false));

function showWhisperCard(portal) {
  activeWhisperRitualId = portal.ritualId || null;
  whisperTitleEl.textContent = portal.label;
  whisperTextEl.textContent = portal.detail || '';
  syncWhisperBtn();
  spotWhisperEl.hidden = false;
}

function hideWhisperCard() {
  spotWhisperEl.hidden = true;
  activeWhisperRitualId = null;
}

function syncWhisperBtn() {
  if (!activeWhisperRitualId) {
    whisperAddBtn.hidden = true;
    return;
  }
  whisperAddBtn.hidden = false;
  const has = selectedRituals.has(activeWhisperRitualId);
  whisperAddBtn.classList.toggle('added', has);
  whisperAddBtn.textContent = has ? '✓ Incluso nel tuo rituale' : '+ Aggiungi al tuo rituale';
}

whisperCloseBtn.addEventListener('click', hideWhisperCard);
whisperAddBtn.addEventListener('click', () => {
  if (!activeWhisperRitualId) return;
  if (selectedRituals.has(activeWhisperRitualId)) selectedRituals.delete(activeWhisperRitualId);
  else selectedRituals.add(activeWhisperRitualId);
  syncWhisperBtn();
  renderRitualList();
});

function toggleRitualDrawer(force) {
  const open = typeof force === 'boolean' ? force : ritualDrawer.hidden;
  ritualDrawer.hidden = !open;
  ritualOpenBtn.setAttribute('aria-expanded', String(open));
}
ritualOpenBtn.addEventListener('click', () => toggleRitualDrawer());
ritualCloseBtn.addEventListener('click', () => toggleRitualDrawer(false));

function renderRitualList() {
  ritualCountEl.textContent = String(selectedRituals.size);
  ritualListEl.innerHTML = '';
  let totalMin = 0;
  let totalEur = 0;

  RITUAL_CATALOG.forEach((item) => {
    const selected = selectedRituals.has(item.id);
    if (selected) {
      totalMin += item.duration;
      totalEur += item.price;
    }
    const st = STATIONS.find((s) => s.id === item.stationId);
    const card = document.createElement('div');
    card.className = `ritual-item${selected ? ' selected' : ''}`;
    card.innerHTML = `
      <div class="ritual-item-main" title="Cammina fino a questa sala">
        <p class="ritual-item-title">${item.title}</p>
        <p class="ritual-item-sub">${item.subtitle}</p>
        <div class="ritual-item-meta">${st ? st.name : ''} · ${item.duration} min · €${item.price}</div>
      </div>
      <button type="button" class="ritual-toggle-btn" aria-label="${selected ? 'Rimuovi' : 'Aggiungi'} ${item.title}">
        ${selected ? '✓' : '+'}
      </button>
    `;
    card.querySelector('.ritual-item-main').addEventListener('click', () => {
      stopContinuousWalk();
      const idx = STATIONS.findIndex((s) => s.id === item.stationId);
      if (idx >= 0) walkToStation(idx);
    });
    card.querySelector('.ritual-toggle-btn').addEventListener('click', () => {
      if (selectedRituals.has(item.id)) selectedRituals.delete(item.id);
      else selectedRituals.add(item.id);
      syncWhisperBtn();
      renderRitualList();
    });
    ritualListEl.appendChild(card);
  });

  const hrs = Math.floor(totalMin / 60);
  const mins = totalMin % 60;
  ritualDurationEl.textContent =
    totalMin === 0 ? '0 min' : hrs > 0 ? `${hrs}h ${mins > 0 ? `${mins}m` : ''}`.trim() : `${mins} min`;
  ritualPriceEl.textContent = `€${totalEur}`;
}

ritualForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const guest = document.querySelector('#booking-name').value.trim();
  const date = bookingDateInput.value;
  const slot = document.querySelector('#booking-slot').value;
  bookingConfirmEl.hidden = false;
  bookingConfirmEl.textContent =
    selectedRituals.size > 0
      ? `Richiesta registrata per ${guest} (${date} · ore ${slot}, ${selectedRituals.size} tappe). Il concierge Æthera confermerà l’esperienza riservata.`
      : 'Seleziona almeno una tappa del percorso per inviare la richiesta.';
});

// ============================================================================
// 60FPS KINEMATIC LOOP (3D Camera-Rig Lean, Counter-Parallax UI & Floorplan)
// ============================================================================

let prevNow = performance.now();
function tickKinematics(now) {
  const dt = Math.min((now - prevNow) / 1000, 0.05);
  prevNow = now;

  const k = 1 - Math.exp(-dt * 5.2);
  pointerSmooth.x += (pointerTarget.x - pointerSmooth.x) * k;
  pointerSmooth.y += (pointerTarget.y - pointerSmooth.y) * k;

  if (!reducedMotion) {
    // Multi-plane 3D parallax between 1080p video stage, spatial portals, and editorial typography
    videoRig.style.setProperty('--rig-x', `${(-pointerSmooth.x * 13).toFixed(2)}px`);
    videoRig.style.setProperty('--rig-y', `${(-pointerSmooth.y * 8).toFixed(2)}px`);
    videoRig.style.setProperty('--rig-ry', `${(pointerSmooth.x * 1.15).toFixed(3)}deg`);
    videoRig.style.setProperty('--rig-rx', `${(-pointerSmooth.y * 0.85).toFixed(3)}deg`);

    markersLayer.style.setProperty('--pin-shift-x', `${(-pointerSmooth.x * 7).toFixed(2)}px`);
    markersLayer.style.setProperty('--pin-shift-y', `${(-pointerSmooth.y * 4.5).toFixed(2)}px`);

    roomPresenceEl.style.setProperty('--ui-x', `${(pointerSmooth.x * 9).toFixed(2)}px`);
    roomPresenceEl.style.setProperty('--ui-y', `${(pointerSmooth.y * 5.5).toFixed(2)}px`);
  }

  // Smoothly interpolate floorplan traveler beacon & viewing cone
  mapState.x += (mapTarget.x - mapState.x) * k;
  mapState.y += (mapTarget.y - mapState.y) * k;
  let da = mapTarget.angle - mapState.angle;
  if (da > 180) da -= 360;
  if (da < -180) da += 360;
  mapState.angle += da * k;

  mapTravelerEl.setAttribute('transform', `translate(${mapState.x.toFixed(1)} ${mapState.y.toFixed(1)})`);
  mapFovEl.setAttribute('transform', `rotate(${mapState.angle.toFixed(1)})`);

  requestAnimationFrame(tickKinematics);
}

// ============================================================================
// BOOTSTRAP INITIAL STATION & PROGRESSIVE PRELOADING
// ============================================================================

async function bootstrap() {
  renderRitualList();
  applyAtmosphere('morning');
  syncStationUI(0);
  requestAnimationFrame(tickKinematics);

  try {
    setPreloadProgress(12, 'Caricamento della Sala d’Acqua in 1080p…');
    const firstIdle = STATIONS[0].idleVideo;
    const firstWalk = WALK_TRANSITIONS['vasche->relax'].video;

    await preloadVideoBlob(firstIdle);
    setPreloadProgress(58, 'Preparazione della camminata a bordo vasca…');
    await preloadVideoBlob(firstWalk);
    setPreloadProgress(88, 'Avvio dell’esperienza immersiva…');

    const activeVid = videos[activeSlot];
    activeVid.src = blobCache.get(firstIdle) || firstIdle;
    activeVid.loop = true;
    activeVid.load();
    await waitVideoReady(activeVid);
    await activeVid.play().catch(() => {});
    activeVid.classList.add('is-active');

    setPreloadProgress(100, 'Pronto');
    preloaderEl.classList.add('is-done');
    preloaderEl.setAttribute('aria-busy', 'false');

    // Silently preload remaining walk transitions & room loops in background!
    preloadNeighbors(0);
    setTimeout(() => {
      STATIONS.slice(1).forEach((s) => preloadVideoBlob(s.idleVideo).catch(() => {}));
      Object.values(WALK_TRANSITIONS).forEach((t) => preloadVideoBlob(t.video).catch(() => {}));
    }, 800);
  } catch (err) {
    console.warn('Avvio con streaming diretto:', err);
    videos[activeSlot].src = STATIONS[0].idleVideo;
    videos[activeSlot].loop = true;
    videos[activeSlot].play().catch(() => {});
    videos[activeSlot].classList.add('is-active');
    preloaderEl.classList.add('is-done');
  }
}

bootstrap();
