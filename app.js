/**
 * app.js — Console Telemetry, Dual-Theme Engine, Eva FUI Backdrop,
 * SEELE Archive & MAGI Modules
 *
 * Pure vanilla ES6 JavaScript. Reads all profile, track, discipline, and ledger
 * content dynamically from `window.PORTFOLIO_DATA` (defined in data.js).
 */

(() => {
  'use strict';

  const THEME_STORAGE_KEY = 'mrigank_console_theme';

  /**
   * Format an integer as a zero-padded 2-digit string (e.g. 6 -> "06").
   * @param {number} value
   * @returns {string}
   */
  const pad2 = (value) => String(value).padStart(2, '0');

  /**
   * Escape HTML special characters for safe template interpolation.
   * @param {unknown} value
   * @returns {string}
   */
  const escapeHtml = (value) =>
    String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  /**
   * Safely read a nested property path (e.g., "identity.name") from an object.
   * @param {Record<string, unknown>} source
   * @param {string} path
   * @returns {unknown}
   */
  const getByPath = (source, path) =>
    path.split('.').reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), source);

  /**
   * Parse time signature string like "7/8" into numerator & denominator.
   * @param {string} timeSig
   * @returns {{ beats: number, division: number }}
   */
  const parseTimeSig = (timeSig) => {
    const parts = String(timeSig || '4/4').split('/');
    const beats = Math.max(2, parseInt(parts[0], 10) || 4);
    const division = Math.max(2, parseInt(parts[1], 10) || 4);
    return { beats, division };
  };

  /**
   * Build regular polygon points centered at (cx, cy).
   * @param {number} cx
   * @param {number} cy
   * @param {number} radius
   * @param {number} sides
   * @param {number} rotationDeg
   * @returns {string}
   */
  const buildPolygonPoints = (cx, cy, radius, sides, rotationDeg) => {
    const points = [];
    const offsetRad = (rotationDeg * Math.PI) / 180;
    for (let i = 0; i < sides; i += 1) {
      const angle = offsetRad + (i * 2 * Math.PI) / sides;
      const x = cx + radius * Math.cos(angle);
      const y = cy + radius * Math.sin(angle);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return points.join(' ');
  };

  /**
   * Generate a deterministic multi-tone Evangelion SVG geometric AT-Field / frequency
   * cover graphic parameterized by track BPM and time signature.
   * @param {Record<string, any>} track
   * @returns {string}
   */
  const buildTrackArtworkSvg = (track) => {
    const bpm = Number(track.bpm) || 120;
    const { beats, division } = parseTimeSig(track.timeSig);
    const cx = 160;
    const cy = 104;

    const baseRotation = (bpm % 45) + 22.5;
    const ringCount = 3 + (bpm % 3);
    const ringPalette = ['var(--eva-purple-bright)', 'var(--eva-blue)', 'var(--eva-red)'];
    const rings = [];

    for (let i = 0; i < ringCount; i += 1) {
      const radius = 70 - i * 13;
      const isOdd = i % 2 === 1;
      const sides = isOdd ? Math.min(12, Math.max(5, beats)) : 8;
      const rot = isOdd ? baseRotation : 22.5;
      const stroke = ringPalette[i % ringPalette.length];
      const opacity = i === 1 ? '0.78' : '0.95';
      rings.push(
        `<polygon points="${buildPolygonPoints(cx, cy, radius, sides, rot)}" fill="none" stroke="${stroke}" stroke-opacity="${opacity}" stroke-width="${i === 0 ? '1.4' : '1.05'}" />`
      );
    }

    const spokes = [];
    for (let b = 0; b < beats; b += 1) {
      const angle = -Math.PI / 2 + (b * 2 * Math.PI) / beats;
      const x1 = cx + 16 * Math.cos(angle);
      const y1 = cy + 16 * Math.sin(angle);
      const x2 = cx + 76 * Math.cos(angle);
      const y2 = cy + 76 * Math.sin(angle);
      spokes.push(
        `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="var(--eva-blue)" stroke-opacity="0.34" stroke-width="1" stroke-dasharray="2 3" />`
      );
    }

    const wavePoints = [];
    const harmonicPoints = [];
    const freqScale = (bpm / 60) * 1.4;
    const amp = 14 + (beats % 5) * 3;
    for (let x = 22; x <= 298; x += 6) {
      const t = (x - 22) / 276;
      const envelope = Math.sin(t * Math.PI);
      const y =
        cy +
        Math.sin(t * Math.PI * 2 * freqScale + division) *
          Math.cos(t * Math.PI * beats * 0.5) *
          amp *
          envelope;
      const yHarm =
        cy +
        Math.cos(t * Math.PI * 2 * (freqScale * 1.25) + beats) *
          (amp * 0.55) *
          envelope;
      wavePoints.push(`${x},${y.toFixed(1)}`);
      harmonicPoints.push(`${x},${yHarm.toFixed(1)}`);
    }

    const trackId = escapeHtml(track.monolithId || `SEELE-${track.index}`);
    const keyLabel = escapeHtml(String(track.key || '').toUpperCase());
    const sigLabel = escapeHtml(`${bpm} BPM // ${track.timeSig}`);

    return `
      <svg class="track-artwork-svg" viewBox="0 0 320 200" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Generative acoustic waveform geometry for ${escapeHtml(track.title)}">
        <rect x="8" y="8" width="304" height="184" fill="none" stroke="var(--eva-purple-bright)" stroke-opacity="0.28" stroke-width="1" />
        <line x1="16" y1="${cy}" x2="304" y2="${cy}" stroke="var(--eva-purple-bright)" stroke-opacity="0.22" stroke-width="1" />
        <line x1="${cx}" y1="16" x2="${cx}" y2="184" stroke="var(--eva-purple-bright)" stroke-opacity="0.22" stroke-width="1" />
        ${spokes.join('')}
        ${rings.join('')}
        <polyline points="${wavePoints.join(' ')}" fill="none" stroke="var(--eva-blue)" stroke-width="1.25" />
        <polyline points="${harmonicPoints.join(' ')}" fill="none" stroke="var(--eva-acid)" stroke-opacity="0.82" stroke-width="0.9" />
        <circle cx="${cx}" cy="${cy}" r="5" fill="none" stroke="var(--eva-red)" stroke-width="1.4" />
        <rect x="${cx - 1.5}" y="${cy - 1.5}" width="3" height="3" fill="var(--eva-blue)" />
        <path d="M16 28 L16 16 L28 16 M292 16 L304 16 L304 28 M16 172 L16 184 L28 184 M292 184 L304 184 L304 172" fill="none" stroke="var(--eva-purple-bright)" stroke-width="1.4" />
        <text x="20" y="30" fill="var(--eva-purple-bright)" font-family="JetBrains Mono, monospace" font-size="8.5" font-weight="700" letter-spacing="0.8">ARTWORK_FEED // ${trackId}</text>
        <text x="300" y="30" text-anchor="end" fill="var(--eva-blue)" font-family="JetBrains Mono, monospace" font-size="8.5" letter-spacing="0.8">${sigLabel}</text>
        <text x="20" y="178" fill="var(--eva-red)" font-family="JetBrains Mono, monospace" font-size="8" font-weight="700" letter-spacing="0.8">KEY // ${keyLabel}</text>
      </svg>
    `;
  };

  /**
   * Render verified external streaming/archive links for a track.
   * @param {Record<string, any>} track
   * @returns {string}
   */
  const buildTrackLinksHtml = (track) => {
    const links = Array.isArray(track.links)
      ? track.links.filter((item) => item && item.url)
      : [];
    if (links.length === 0) {
      return '<span class="telemetry-muted">STUDIO VAULT // INQUIRE FOR PRIVATE STEMS</span>';
    }
    return links
      .map(
        (item) =>
          `<a class="track-ext-link" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.label)} ↗</a>`
      )
      .join('');
  };

  /**
   * Build structured telemetry <dl> HTML for inline mobile drawers.
   * @param {Record<string, any>} track
   * @returns {string}
   */
  const buildTelemetryListHtml = (track) => `
    <dl class="inspector-telemetry-grid">
      <div class="telemetry-cell telemetry-full">
        <dt>ROLE &amp; CREDITS</dt>
        <dd>${escapeHtml(track.role)}</dd>
      </div>
      <div class="telemetry-cell">
        <dt>BPM</dt>
        <dd>${escapeHtml(track.bpmDisplay || track.bpm)}</dd>
      </div>
      <div class="telemetry-cell">
        <dt>KEY</dt>
        <dd>${escapeHtml(track.key)}</dd>
      </div>
      <div class="telemetry-cell">
        <dt>TIME SIGNATURE</dt>
        <dd>${escapeHtml(track.timeSig)}</dd>
      </div>
      <div class="telemetry-cell">
        <dt>DURATION / STATUS</dt>
        <dd>${escapeHtml(track.duration)}</dd>
      </div>
      <div class="telemetry-cell telemetry-full">
        <dt>ENGINEERING NOTES</dt>
        <dd>${escapeHtml(track.note)}</dd>
      </div>
      <div class="telemetry-cell telemetry-full">
        <dt>SOURCE / STREAMING LINKS</dt>
        <dd class="telemetry-links-row">${buildTrackLinksHtml(track)}</dd>
      </div>
    </dl>
  `;

  /**
   * Hydrate identity, Hero, HUD status, footer channels, and header counts from window.PORTFOLIO_DATA.
   */
  const hydrateFromData = () => {
    const data = window.PORTFOLIO_DATA;
    if (!data || !data.identity) return;

    const { identity, tracks = [], disciplines = [], ledger = [] } = data;

    document.querySelectorAll('[data-bind]').forEach((el) => {
      const val = getByPath(data, el.dataset.bind);
      if (typeof val === 'string' && val.length > 0) {
        el.textContent = val;
      }
    });

    const statusText = document.getElementById('hud-status-text');
    if (statusText && identity.status?.mode) {
      const [primary, loc] = identity.status.mode.split(' // ');
      if (loc) {
        statusText.innerHTML = `${escapeHtml(primary)}<span class="status-loc"> // ${escapeHtml(loc)}</span>`;
      } else {
        statusText.textContent = identity.status.mode;
      }
    }

    const heroSync = document.getElementById('hero-sync');
    if (heroSync && identity.status?.system && identity.status?.syncRate) {
      heroSync.textContent = `${identity.status.system} // SYNC ${identity.status.syncRate}`;
    }

    const heroDossier = document.getElementById('hero-dossier');
    if (heroDossier) {
      const locLine = Array.isArray(identity.locations)
        ? identity.locations.join(' — ')
        : identity.location || 'MUMBAI — GURGAON';
      heroDossier.textContent = `FILE: MS-2026 // ${locLine} // SOUND ONLY`;
    }

    const coordsEl = document.getElementById('hero-coordinates');
    if (coordsEl && Array.isArray(identity.locations)) {
      coordsEl.innerHTML = '';
      identity.locations.forEach((loc) => {
        const chip = document.createElement('span');
        chip.className = 'coord-chip';
        chip.textContent = loc;
        coordsEl.appendChild(chip);
      });
    }

    const worksCount = document.getElementById('works-count');
    if (worksCount) {
      worksCount.textContent = `${pad2(tracks.length)} MONOLITHS`;
    }

    const ledgerCount = document.getElementById('ledger-count');
    if (ledgerCount) {
      ledgerCount.textContent = `${pad2(disciplines.length)} NODES // ${pad2(ledger.length)} CREDITS`;
    }

    const emailEl = document.getElementById('contact-email');
    if (emailEl && identity.email) {
      emailEl.href = `mailto:${identity.email}`;
      emailEl.textContent = identity.email;
    }

    const phoneEl = document.getElementById('contact-phone');
    if (phoneEl && identity.phone) {
      phoneEl.href = identity.whatsappUrl || `tel:${identity.phone}`;
      phoneEl.textContent = identity.phone;
    }

    const socialRowEl = document.getElementById('scaffold-social-row');
    if (socialRowEl && Array.isArray(identity.socials)) {
      const activeSocials = identity.socials.filter((item) => item && item.url);
      socialRowEl.innerHTML = activeSocials
        .map(
          (item) => `
            <a
              class="social-channel-link"
              href="${escapeHtml(item.url)}"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span class="social-channel-code">${escapeHtml(item.code || item.id)}</span>
              <span class="social-channel-arrow" aria-hidden="true">↗</span>
            </a>
          `
        )
        .join('');
    }

    if (identity.name && identity.katakana) {
      document.title = `${identity.name} // ${identity.katakana} — Producer, Guitarist & Mix Engineer`;
    }
  };

  /**
   * Initialize the [ OVERDRIVE | ANALOG ] hardware theme toggle.
   */
  const initThemeToggle = () => {
    const toggleBtn = document.getElementById('theme-toggle');
    if (!toggleBtn) return;

    const options = toggleBtn.querySelectorAll('.theme-option');

    const applyTheme = (mode) => {
      const isAnalog = mode === 'analog';
      if (isAnalog) {
        document.documentElement.dataset.theme = 'analog';
      } else {
        delete document.documentElement.dataset.theme;
      }

      toggleBtn.setAttribute('aria-pressed', String(isAnalog));
      options.forEach((opt) => {
        opt.classList.toggle('is-active', opt.dataset.mode === (isAnalog ? 'analog' : 'overdrive'));
      });

      try {
        localStorage.setItem(THEME_STORAGE_KEY, isAnalog ? 'analog' : 'overdrive');
      } catch {
        // Ignore storage restrictions
      }
    };

    let savedTheme = 'overdrive';
    try {
      const stored = localStorage.getItem(THEME_STORAGE_KEY);
      if (stored === 'analog' || stored === 'overdrive') {
        savedTheme = stored;
      }
    } catch {
      savedTheme = 'overdrive';
    }

    applyTheme(savedTheme);

    toggleBtn.addEventListener('click', () => {
      const current = document.documentElement.dataset.theme === 'analog' ? 'analog' : 'overdrive';
      applyTheme(current === 'analog' ? 'overdrive' : 'analog');
    });
  };

  /**
   * Start live India studio clock (MUM // GGN — HH:MM:SS IST) via Asia/Kolkata.
   */
  const initIndiaClock = () => {
    const istEl = document.getElementById('clock-ist');
    if (!istEl) return;

    const istFormatter = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
      timeZone: 'Asia/Kolkata',
    });

    const tick = () => {
      const now = new Date();
      const istTime = istFormatter.format(now);
      istEl.textContent = istTime;
      istEl.setAttribute('datetime', istTime);
    };

    tick();
    window.setInterval(tick, 1000);
  };

  /**
   * Align Section 02 & Section 03 background SVG watermarks inside #eva-telemetry-bg,
   * drive the right-margin dB scroll rail, and apply subtle scroll drift to the
   * Hero ASCII electric guitar schematic via requestAnimationFrame.
   * @returns {() => void}
   */
  const initScrollAndBackdropTelemetry = () => {
    const fillEl = document.getElementById('db-fill');
    const needleEl = document.getElementById('db-needle');
    const readoutEl = document.getElementById('db-readout');
    const guitarEl = document.getElementById('eva-ascii-guitar');
    const worksSection = document.getElementById('works');
    const ledgerSection = document.getElementById('ledger');
    const bgWorks = document.getElementById('eva-bg-works');
    const bgLedger = document.getElementById('eva-bg-ledger');
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafPending = false;

    const alignBackdropBands = () => {
      if (worksSection && bgWorks) {
        bgWorks.style.top = `${worksSection.offsetTop + 140}px`;
      }
      if (ledgerSection && bgLedger) {
        bgLedger.style.top = `${ledgerSection.offsetTop + 120}px`;
      }
    };

    const updateTelemetry = () => {
      rafPending = false;
      const docEl = document.documentElement;
      const maxScroll = docEl.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      const percent = ratio * 100;

      if (fillEl && needleEl && readoutEl) {
        fillEl.style.height = `${percent.toFixed(2)}%`;
        needleEl.style.top = `${percent.toFixed(2)}%`;
        readoutEl.textContent = `${pad2(Math.round(percent))}%`;
      }

      if (guitarEl && !prefersReducedMotion) {
        const driftY = Math.min(84, window.scrollY * 0.08);
        guitarEl.style.transform = `translate3d(0, ${driftY.toFixed(1)}px, 0)`;
      }
    };

    const requestUpdate = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(updateTelemetry);
    };

    const resyncAll = () => {
      alignBackdropBands();
      requestUpdate();
    };

    resyncAll();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', resyncAll, { passive: true });

    return resyncAll;
  };

  /**
   * Section 02: Render SEELE "SOUND ONLY" Monolith Grid, Category Filters,
   * Sticky MAGI Telemetry Inspector, and Mobile Inline Accordion Drawers.
   * @param {() => void} onLayoutChange
   */
  const initWorksSection = (onLayoutChange) => {
    const data = window.PORTFOLIO_DATA;
    const tracks = data?.tracks;
    const filtersEl = document.getElementById('works-filters');
    const filterTelemetryEl = document.getElementById('filter-telemetry');
    const gridEl = document.getElementById('monolith-grid');
    if (!Array.isArray(tracks) || tracks.length === 0 || !filtersEl || !gridEl) return;

    const inspectorEls = {
      id: document.getElementById('inspector-id'),
      cat: document.getElementById('inspector-cat'),
      art: document.getElementById('inspector-art-frame'),
      index: document.getElementById('inspector-index'),
      title: document.getElementById('inspector-title'),
      role: document.getElementById('inspector-role'),
      bpm: document.getElementById('inspector-bpm'),
      key: document.getElementById('inspector-key'),
      timeSig: document.getElementById('inspector-timesig'),
      duration: document.getElementById('inspector-duration'),
      note: document.getElementById('inspector-note'),
      links: document.getElementById('inspector-links'),
    };

    const categories =
      Array.isArray(data.trackCategories) && data.trackCategories.length > 0
        ? data.trackCategories
        : ['ALL', ...new Set(tracks.map((t) => t.category))];

    let activeCategory = 'ALL';
    let selectedTrackIndex = tracks[0].index;
    let mobileOpenIndex = tracks[0].index;

    const getFilteredTracks = () =>
      activeCategory === 'ALL' ? tracks : tracks.filter((t) => t.category === activeCategory);

    const renderInspector = (track) => {
      if (!track) return;
      if (inspectorEls.id) {
        inspectorEls.id.textContent = `MAGI_INSPECTOR // ${track.monolithId || `SEELE-${track.index}`}`;
      }
      if (inspectorEls.cat) inspectorEls.cat.textContent = track.category;
      if (inspectorEls.art) inspectorEls.art.innerHTML = buildTrackArtworkSvg(track);
      if (inspectorEls.index) inspectorEls.index.textContent = `SIGNAL ${track.index}`;
      if (inspectorEls.title) inspectorEls.title.textContent = track.title;
      if (inspectorEls.role) inspectorEls.role.textContent = track.role;
      if (inspectorEls.bpm) inspectorEls.bpm.textContent = String(track.bpmDisplay || track.bpm);
      if (inspectorEls.key) inspectorEls.key.textContent = track.key;
      if (inspectorEls.timeSig) inspectorEls.timeSig.textContent = track.timeSig;
      if (inspectorEls.duration) inspectorEls.duration.textContent = track.duration;
      if (inspectorEls.note) inspectorEls.note.textContent = track.note;
      if (inspectorEls.links) inspectorEls.links.innerHTML = buildTrackLinksHtml(track);
    };

    const syncMonolithStates = () => {
      const items = gridEl.querySelectorAll('.monolith-item');
      items.forEach((item) => {
        const idx = item.dataset.index;
        const btn = item.querySelector('.monolith-slab');
        const isActive = idx === selectedTrackIndex;
        const isOpen = idx === mobileOpenIndex;

        item.classList.toggle('is-open', isOpen);
        if (btn) {
          btn.classList.toggle('is-active', isActive);
          btn.setAttribute('aria-pressed', String(isActive));
          btn.setAttribute('aria-expanded', String(isOpen));
        }
      });
    };

    const renderFilters = () => {
      filtersEl.innerHTML = '';
      categories.forEach((category) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = `filter-btn${category === activeCategory ? ' is-active' : ''}`;
        btn.textContent = category;
        btn.setAttribute('aria-pressed', String(category === activeCategory));
        btn.addEventListener('click', () => {
          if (activeCategory === category) return;
          activeCategory = category;
          renderFilters();
          renderMonoliths();
          onLayoutChange();
        });
        filtersEl.appendChild(btn);
      });
    };

    const renderMonoliths = () => {
      const visibleTracks = getFilteredTracks();
      if (!visibleTracks.some((t) => t.index === selectedTrackIndex)) {
        selectedTrackIndex = visibleTracks[0]?.index ?? null;
      }
      if (mobileOpenIndex && !visibleTracks.some((t) => t.index === mobileOpenIndex)) {
        mobileOpenIndex = visibleTracks[0]?.index ?? null;
      }

      if (filterTelemetryEl) {
        filterTelemetryEl.textContent = `CHANNEL: ${activeCategory} // ${pad2(visibleTracks.length)} ACTIVE`;
      }

      gridEl.innerHTML = '';
      visibleTracks.forEach((track) => {
        const item = document.createElement('div');
        item.className = 'monolith-item';
        item.dataset.index = track.index;
        item.setAttribute('role', 'listitem');

        const isActive = track.index === selectedTrackIndex;
        const isOpen = track.index === mobileOpenIndex;
        if (isOpen) item.classList.add('is-open');

        item.innerHTML = `
          <button
            type="button"
            class="monolith-slab${isActive ? ' is-active' : ''}"
            aria-pressed="${String(isActive)}"
            aria-expanded="${String(isOpen)}"
            aria-controls="drawer-${escapeHtml(track.index)}"
          >
            <span class="monolith-head">
              <span class="monolith-sound-only">SOUND ONLY // TRACK ${escapeHtml(track.index)}</span>
              <span class="monolith-timesig-tag">[${escapeHtml(track.timeSig)}]</span>
            </span>
            <span class="monolith-body">
              <span class="monolith-active-badge">■ ACTIVE_SIGNAL</span>
              <span class="monolith-title">${escapeHtml(track.title)}</span>
            </span>
            <span class="monolith-foot">
              <span class="monolith-genre">${escapeHtml(track.genre)}</span>
              <span class="monolith-duration">${escapeHtml(track.duration)}</span>
            </span>
          </button>
          <div class="monolith-drawer" id="drawer-${escapeHtml(track.index)}">
            <div class="monolith-drawer-inner">
              <div class="drawer-art-frame">
                ${buildTrackArtworkSvg(track)}
              </div>
              ${buildTelemetryListHtml(track)}
            </div>
          </div>
        `;

        const slabBtn = item.querySelector('.monolith-slab');
        if (slabBtn) {
          slabBtn.addEventListener('mouseenter', () => {
            renderInspector(track);
          });

          slabBtn.addEventListener('focus', () => {
            renderInspector(track);
          });

          slabBtn.addEventListener('click', () => {
            selectedTrackIndex = track.index;
            if (window.innerWidth < 960) {
              mobileOpenIndex = mobileOpenIndex === track.index ? null : track.index;
            } else {
              mobileOpenIndex = track.index;
            }
            syncMonolithStates();
            renderInspector(track);
            onLayoutChange();
          });
        }

        gridEl.appendChild(item);
      });

      const activeTrack =
        visibleTracks.find((t) => t.index === selectedTrackIndex) || visibleTracks[0];
      renderInspector(activeTrack);
    };

    gridEl.addEventListener('mouseleave', () => {
      const currentTrack = tracks.find((t) => t.index === selectedTrackIndex) || tracks[0];
      renderInspector(currentTrack);
    });

    gridEl.addEventListener('transitionend', (event) => {
      if (event.target instanceof HTMLElement && event.target.classList.contains('monolith-drawer')) {
        onLayoutChange();
      }
    });

    renderFilters();
    renderMonoliths();
  };

  /**
   * Section 03: Render MAGI 3-Node Discipline Matrix & Performance/Education Ledger.
   */
  const initLedgerSection = () => {
    const data = window.PORTFOLIO_DATA;
    if (!data) return;

    const triadGridEl = document.getElementById('magi-triad-grid');
    if (triadGridEl && Array.isArray(data.disciplines)) {
      triadGridEl.innerHTML = '';
      data.disciplines.forEach((node) => {
        const card = document.createElement('article');
        card.className = 'magi-node-shell';
        card.dataset.node = node.id || node.nodeName || '';

        const capsHtml = Array.isArray(node.capabilities)
          ? node.capabilities.map((cap) => `<li>${escapeHtml(cap)}</li>`).join('')
          : '';

        card.innerHTML = `
          <div class="magi-node-inner">
            <header class="magi-node-header">
              <span>${escapeHtml(node.code)}</span>
              <span class="magi-node-loc">${escapeHtml(node.location)}</span>
            </header>
            <div class="magi-node-body">
              <h3 class="magi-node-title">${escapeHtml(node.title)}</h3>
              <p class="magi-node-focus">${escapeHtml(node.focus)}</p>
              <p class="magi-node-summary">${escapeHtml(node.summary)}</p>
              <ul class="magi-node-caps">${capsHtml}</ul>
            </div>
            <footer class="magi-node-footer">
              <span>MAGI_NODE // ONLINE</span>
              <span class="magi-spec-stamp">${escapeHtml(node.specStamp || '')}</span>
            </footer>
          </div>
        `;
        triadGridEl.appendChild(card);
      });
    }

    const ledgerTbody = document.getElementById('ledger-tbody');
    if (ledgerTbody && Array.isArray(data.ledger)) {
      ledgerTbody.innerHTML = '';
      data.ledger.forEach((entry, idx) => {
        const row = document.createElement('tr');
        row.className = 'ledger-row';
        const indexLabel = entry.index || pad2(idx + 1);
        const refLinkHtml = entry.url
          ? ` <a class="ledger-ref-link" href="${escapeHtml(entry.url)}" target="_blank" rel="noopener noreferrer">[REF ↗]</a>`
          : '';

        row.innerHTML = `
          <td class="ledger-index" data-label="INDEX">${escapeHtml(indexLabel)}</td>
          <td class="ledger-project" data-label="PROJECT / INSTITUTION">${escapeHtml(entry.title)}</td>
          <td class="ledger-role" data-label="ROLE / DISCIPLINE">${escapeHtml(entry.role)}</td>
          <td class="ledger-location" data-label="LOCATION / CONTEXT"><span>${escapeHtml(entry.location)}</span>${refLinkHtml}</td>
        `;
        ledgerTbody.appendChild(row);
      });
    }
  };

  /**
   * Boot console modules once DOM is ready.
   */
  const boot = () => {
    hydrateFromData();
    initThemeToggle();
    initIndiaClock();
    const resyncTelemetry = initScrollAndBackdropTelemetry();
    initWorksSection(resyncTelemetry);
    initLedgerSection();
    resyncTelemetry();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
