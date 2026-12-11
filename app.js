(() => {
  const DATA = window.TRIP_DATA;
  const STORAGE_KEY = 'saga_fukuoka_accommodation_discussion_v2';

  const defaultState = {
    activeCompanion: 'A',
    activeStage: 'all',
    viewMode: 'cards',
    currency: 'TWD',
    mapProvider: 'gsi', // 'gsi' | 'esri' | 'gmap'
    showBudget: true,
    showLandmarks: true,
    activeFilters: [],
    sortBy: 'default',
    focusedStayId: 'fukuoka-4',
    selectedByStage: {
      saga: null,
      ureshino: 'ureshino-1',
      karatsu: null,
      fukuoka: null
    },
    selectedTs: {
      saga: 0,
      ureshino: 0,
      karatsu: 0,
      fukuoka: 0
    },
    votes: {},
    votesTs: {},
    notes: {},
    notesTs: {},
    gasUrl: '',
    publicSiteUrl: '',
    lastCloudSyncAt: 0
  };

  let state = loadState();
  let map = null;
  let tileLayer = null;
  let markersLayer = null;
  let linesLayer = null;
  let markerByStayId = {};
  let tileErrorCount = 0;
  let syncInFlight = false;
  let pendingPush = false;
  let pushTimer = null;
  let cloudStatusState = 'off'; // 'off' | 'ok' | 'busy' | 'err'
  let cloudErrorMsg = '';

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        selectedByStage: {
          ...defaultState.selectedByStage,
          ...(parsed.selectedByStage || {})
        },
        selectedTs: {
          ...defaultState.selectedTs,
          ...(parsed.selectedTs || {})
        },
        votes: parsed.votes || {},
        votesTs: parsed.votesTs || {},
        notes: parsed.notes || {},
        notesTs: parsed.notesTs || {}
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // 忽略私密瀏覽限制
    }
  }

  // ==================== Formatting & Math Helpers ====================
  function haversineKm(lat1, lng1, lat2, lng2) {
    const toRad = (deg) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function formatDist(km) {
    if (km < 1) return `${Math.round(km * 1000)} m`;
    return `${km.toFixed(2)} km`;
  }

  function twdToJpy(twd) {
    return Math.round(twd / DATA.exchangeRate);
  }

  function formatNum(n) {
    return Number(n).toLocaleString('zh-TW');
  }

  function formatDualPrice(twdVal, jpyVal) {
    const twd = twdVal != null ? twdVal : Math.round(jpyVal * DATA.exchangeRate);
    const jpy = jpyVal != null ? jpyVal : twdToJpy(twdVal);
    if (state.currency === 'TWD') {
      return {
        main: `$${formatNum(twd)} TWD`,
        sub: `約 ¥${formatNum(jpy)} JPY`
      };
    }
    return {
      main: `¥${formatNum(jpy)} JPY`,
      sub: `約 $${formatNum(twd)} TWD`
    };
  }

  function getStageById(id) {
    return DATA.stages.find((s) => s.id === id);
  }

  function getStayById(id) {
    return DATA.accommodations.find((a) => a.id === id);
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      el.hidden = true;
    }, 3600);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // ==================== Stage 40x30 SVG Mini Illustrations ====================
  const STAGE_MINI_SVGS = {
    all: `
      <path d="M5 24C12 10 28 10 35 24" stroke="#3E3A39" stroke-width="1.7" stroke-linecap="round"/>
      <rect x="8" y="13" width="12" height="9" rx="2.5" fill="#B9DAA5" stroke="#3E3A39" stroke-width="1.7"/>
      <circle cx="11" cy="23" r="2" fill="#FFFFFF" stroke="#3E3A39" stroke-width="1.7"/>
      <circle cx="17" cy="23" r="2" fill="#FFFFFF" stroke="#3E3A39" stroke-width="1.7"/>
      <circle cx="29" cy="11" r="4" fill="#F6D27A" stroke="#3E3A39" stroke-width="1.7"/>
    `,
    saga: `
      <ellipse cx="20" cy="12" rx="8" ry="9" fill="#F6D27A" stroke="#3E3A39" stroke-width="1.7"/>
      <path d="M16 4C18 9 18 15 16 20M24 4C22 9 22 15 24 20" stroke="#F2A497" stroke-width="1.7"/>
      <path d="M17 21L18 24H22L23 21" stroke="#3E3A39" stroke-width="1.7"/>
      <rect x="16.5" y="24" width="7" height="4" rx="1" fill="#A8D3E6" stroke="#3E3A39" stroke-width="1.7"/>
    `,
    ureshino: `
      <path d="M14 11C13 8 16 6 15 3M20 11C19 8 22 6 21 3M26 11C25 8 28 6 27 3" stroke="#F2A497" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M8 18C8 24 13 27 20 27C27 27 32 24 32 18H8Z" fill="#A8D3E6" stroke="#3E3A39" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M10 18H30" stroke="#3E3A39" stroke-width="1.7" stroke-linecap="round"/>
    `,
    karatsu: `
      <path d="M10 26V16H6L14 9L22 16H18V26H10Z" fill="#FFFFFF" stroke="#3E3A39" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M7 19H21" stroke="#3E3A39" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M29 26V19M29 12L24 19H34L29 12Z" fill="#B9DAA5" stroke="#3E3A39" stroke-width="1.7" stroke-linejoin="round"/>
      <path d="M4 26H36" stroke="#3E3A39" stroke-width="1.7" stroke-linecap="round"/>
    `,
    fukuoka: `
      <path d="M8 25V16C8 10 13 7 20 7C27 7 32 10 32 16V25" fill="#A8D3E6" stroke="#3E3A39" stroke-width="1.7"/>
      <path d="M13 25V17H27V25" fill="#FFFFFF" stroke="#3E3A39" stroke-width="1.7"/>
      <circle cx="20" cy="13" r="2.2" fill="#F6D27A" stroke="#3E3A39" stroke-width="1.5"/>
      <path d="M5 25H35" stroke="#3E3A39" stroke-width="1.7" stroke-linecap="round"/>
    `
  };

  function updateStageMiniIllust(stageId, animate = true) {
    const svg = document.getElementById('stageMiniSvg');
    const mover = document.getElementById('stageMover');
    const tab = document.querySelector(`.stage-tab[data-stage="${stageId}"]`);
    const track = document.querySelector('.stage-illust-track');
    if (!svg || !mover || !tab || !track) return;

    svg.innerHTML = STAGE_MINI_SVGS[stageId] || STAGE_MINI_SVGS.all;

    const trackRect = track.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    if (trackRect.width > 0) {
      const targetX = tabRect.left - trackRect.left + tabRect.width / 2 - 20;
      mover.style.transform = `translateX(${Math.max(0, targetX)}px)`;
      if (animate) {
        mover.classList.remove('hopping');
        void mover.offsetWidth;
        mover.classList.add('hopping');
      }
    }
  }

  // ==================== Alerts & Header ====================
  function renderAlerts() {
    const container = document.getElementById('alertsContainer');
    container.innerHTML = DATA.alerts
      .map(
        (a) => `
        <article class="alert-box alert-${a.type}">
          <strong>${escapeHtml(a.title)}</strong>
          <p>${escapeHtml(a.body)}</p>
        </article>
      `
      )
      .join('');
  }

  function calculateSelectedTotals() {
    let totalTwd = 0;
    let totalJpy = 0;
    let count = 0;
    let hasEstimated = false;
    const breakdown = [];

    DATA.stages.forEach((stage) => {
      const chosenId = state.selectedByStage[stage.id];
      const stay = chosenId ? getStayById(chosenId) : null;
      if (stay) {
        count += 1;
        const twd = stay.actualTotalTwd;
        const jpy = stay.actualTotalJpy != null ? stay.actualTotalJpy : twdToJpy(twd);
        totalTwd += twd;
        totalJpy += jpy;
        if (stay.actualTotalIsEstimated) hasEstimated = true;
        breakdown.push({ stage, stay, twd, jpy });
      } else {
        breakdown.push({ stage, stay: null, twd: 0, jpy: 0 });
      }
    });

    return { totalTwd, totalJpy, count, hasEstimated, breakdown };
  }

  function renderBudgetSummary() {
    const { totalTwd, totalJpy, count, hasEstimated } = calculateSelectedTotals();
    document.getElementById('selectedCount').textContent = String(count);

    // 更新票選進度膠囊
    const votedCount = DATA.accommodations.filter((s) => {
      const v = state.votes[s.id];
      return v && (v.A || v.B);
    }).length;
    const progressPill = document.getElementById('voteProgressPill');
    if (progressPill) {
      progressPill.textContent = `🗳️ 已表態 ${votedCount}/${DATA.accommodations.length} 間`;
    }

    const headerEl = document.getElementById('headerTotalCost');
    const dockEl = document.getElementById('dockTotalPreview');
    const eyeBtn = document.getElementById('toggleBudgetBtn');

    if (!state.showBudget) {
      headerEl.textContent = '已隱藏（點眼睛顯示）';
      dockEl.textContent = '已隱藏';
      eyeBtn.setAttribute('aria-pressed', 'false');
      return;
    }

    eyeBtn.setAttribute('aria-pressed', 'true');
    const prefix = hasEstimated ? '約 ' : '';
    const main =
      state.currency === 'TWD'
        ? `${prefix}$${formatNum(totalTwd)} TWD`
        : `${prefix}¥${formatNum(totalJpy)} JPY`;
    const perPerson =
      state.currency === 'TWD'
        ? `$${formatNum(Math.round(totalTwd / DATA.guests))}/人`
        : `¥${formatNum(Math.round(totalJpy / DATA.guests))}/人`;

    headerEl.textContent = `${main}（${perPerson}）`;
    dockEl.textContent = `${count}/4段 · ${main}`;
  }

  // ==================== Filtering & Sorting ====================
  function matchesFilter(stay) {
    return state.activeFilters.every((key) => {
      if (key === 'votedLike') {
        const v = state.votes[stay.id];
        return v && (v.A === 'like' || v.B === 'like');
      }
      if (key === 'parking') {
        return stay.facilities.parking.status === true || stay.facilities.parking.status === 'paid';
      }
      const fac = stay.facilities[key];
      return fac && fac.status === true;
    });
  }

  function getFilteredStays() {
    let list = DATA.accommodations.filter((s) => {
      if (state.activeStage !== 'all' && s.stageId !== state.activeStage) return false;
      return matchesFilter(s);
    });

    if (state.sortBy === 'scoreDesc') {
      list = [...list].sort((a, b) => b.scores.total - a.scores.total);
    } else if (state.sortBy === 'priceAsc') {
      list = [...list].sort((a, b) => a.singleNightPriceTwd - b.singleNightPriceTwd);
    } else if (state.sortBy === 'priceDesc') {
      list = [...list].sort((a, b) => b.singleNightPriceTwd - a.singleNightPriceTwd);
    } else if (state.sortBy === 'ratingDesc') {
      list = [...list].sort((a, b) => b.rating - a.rating);
    }

    return list;
  }

  // ==================== Map & Tile Providers (No OSM 403!) ====================
  const TILE_PROVIDERS = {
    gsi: {
      url: 'https://cyberjapandata.gsi.go.jp/xyz/pale/{z}/{x}/{y}.png',
      options: {
        attribution: '&copy; 国土地理院（地理院タイル）',
        minZoom: 5,
        maxZoom: 18,
        maxNativeZoom: 17
      }
    },
    esri: {
      url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
      options: {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 18,
        maxNativeZoom: 18
      }
    }
  };

  function applyTileProvider(providerKey) {
    if (providerKey === 'gmap') {
      document.getElementById('map').hidden = true;
      document.getElementById('gmapEmbedWrap').hidden = false;
      updateGoogleEmbedUrl();
      return;
    }

    document.getElementById('map').hidden = false;
    document.getElementById('gmapEmbedWrap').hidden = true;
    const gmapFrame = document.getElementById('gmapEmbedFrame');
    if (gmapFrame && gmapFrame.getAttribute('src')) {
      gmapFrame.removeAttribute('src');
    }

    if (!map) return;
    if (tileLayer) {
      map.removeLayer(tileLayer);
    }
    tileErrorCount = 0;

    const cfg = TILE_PROVIDERS[providerKey] || TILE_PROVIDERS.gsi;
    tileLayer = L.tileLayer(cfg.url, cfg.options);

    tileLayer.on('tileerror', () => {
      tileErrorCount += 1;
      // 若地理院在特定網路無法載入，自動退回 Esri 街道圖
      if (providerKey === 'gsi' && tileErrorCount >= 4) {
        state.mapProvider = 'esri';
        saveState();
        syncProviderButtons();
        applyTileProvider('esri');
        showToast('地理院圖磚連線異常，已自動切換為 Esri 街道圖');
      }
    });

    tileLayer.addTo(map);
    setTimeout(() => map.invalidateSize(), 60);
  }

  function updateGoogleEmbedUrl() {
    const frame = document.getElementById('gmapEmbedFrame');
    if (!frame) return;
    const stay = getStayById(state.focusedStayId) || DATA.accommodations[0];
    const query = `${stay.lat},${stay.lng}`;
    frame.src = `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&output=embed`;
  }

  function syncProviderButtons() {
    document.querySelectorAll('.provider-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.provider === state.mapProvider);
    });
  }

  function initMap() {
    const mapContainer = document.getElementById('map');
    if (typeof window.L === 'undefined') {
      renderFallbackSvgMap(mapContainer);
      return;
    }

    map = L.map(mapContainer, {
      zoomControl: true,
      scrollWheelZoom: true
    }).setView([33.36, 130.22], 9);

    linesLayer = L.layerGroup().addTo(map);
    markersLayer = L.layerGroup().addTo(map);

    applyTileProvider(state.mapProvider);
    renderMapMarkers();
    zoomMapToStage(state.activeStage);
  }

  function renderFallbackSvgMap(container) {
    const stays =
      state.activeStage === 'all'
        ? DATA.accommodations
        : DATA.accommodations.filter((s) => s.stageId === state.activeStage);
    const lats = stays.map((s) => s.lat);
    const lngs = stays.map((s) => s.lng);
    const minLat = Math.min(...lats) - 0.02;
    const maxLat = Math.max(...lats) + 0.02;
    const minLng = Math.min(...lngs) - 0.02;
    const maxLng = Math.max(...lngs) + 0.02;
    const projX = (lng) => 36 + ((lng - minLng) / (maxLng - minLng || 1)) * 328;
    const projY = (lat) => 264 - ((lat - minLat) / (maxLat - minLat || 1)) * 228;

    const dots = stays
      .map((s) => {
        const x = projX(s.lng).toFixed(1);
        const y = projY(s.lat).toFixed(1);
        return `
          <g transform="translate(${x}, ${y})">
            <circle r="7" fill="#A8D3E6" stroke="#3E3A39" stroke-width="2.5"/>
            <text x="10" y="4" font-size="11" font-weight="700" fill="#3E3A39">${escapeHtml(s.code)}</text>
          </g>
        `;
      })
      .join('');

    container.innerHTML = `
      <svg class="offline-map-svg" viewBox="0 0 400 300" aria-label="九州佐賀福岡相對位置圖">
        <rect x="0" y="0" width="400" height="300" fill="#E9F2F6"/>
        <text x="12" y="22" font-size="11" fill="#3E3A39" font-weight="700">離線座標示意圖（可點上方「Google嵌入」或卡片連結查看街景）</text>
        ${dots}
      </svg>
    `;
  }

  function renderMapMarkers() {
    if (!map || !markersLayer) return;
    markersLayer.clearLayers();
    linesLayer.clearLayers();
    markerByStayId = {};

    const staysToShow =
      state.activeStage === 'all'
        ? DATA.accommodations
        : DATA.accommodations.filter((s) => s.stageId === state.activeStage);

    if (state.showLandmarks) {
      const lms =
        state.activeStage === 'all'
          ? DATA.landmarks
          : DATA.landmarks.filter((l) => l.stageId === state.activeStage);

      lms.forEach((lm) => {
        const isVenue = lm.category === '演唱會會場';
        const icon = L.divIcon({
          className: 'custom-map-pin',
          html: `<div class="pin-bubble ${isVenue ? 'pin-venue' : 'pin-station'}">${isVenue ? '🎤' : '🚉'} ${escapeHtml(lm.name.split('（')[0])}</div>`,
          iconSize: null,
          iconAnchor: [40, 14]
        });
        L.marker([lm.lat, lm.lng], { icon })
          .bindPopup(`<strong>${escapeHtml(lm.name)}</strong><br><small>${escapeHtml(lm.category)}</small><br>${escapeHtml(lm.note)}`)
          .addTo(markersLayer);
      });
    }

    staysToShow.forEach((stay) => {
      const isChosen = state.selectedByStage[stay.stageId] === stay.id;
      const isFocused = state.focusedStayId === stay.id;
      const cls = isFocused ? 'pin-focused' : isChosen ? 'pin-chosen' : 'pin-stay';
      const dual = formatDualPrice(
        stay.singleNightPriceTwd,
        stay.discountedPriceJpy || stay.singleNightPriceJpy
      );

      const icon = L.divIcon({
        className: 'custom-map-pin',
        html: `<div class="pin-bubble ${cls}">${isChosen ? '✅' : '🏠'} ${escapeHtml(stay.code)} · ${escapeHtml(dual.main)}（${stay.scores.total.toFixed(1)}分）</div>`,
        iconSize: null,
        iconAnchor: [62, 16]
      });

      const marker = L.marker([stay.lat, stay.lng], { icon, zIndexOffset: isFocused ? 500 : 100 });
      const gmapUrl = `https://www.google.com/maps/search/?api=1&query=${stay.lat},${stay.lng}`;
      marker.bindPopup(`
        <div style="min-width:215px;font-family:var(--font-main);">
          <strong>${escapeHtml(stay.code)}｜${escapeHtml(stay.shortName)}</strong><br/>
          <span>${escapeHtml(dual.main)}（${escapeHtml(dual.sub)}）</span><br/>
          <span>綜合評分：<strong>${stay.scores.total.toFixed(1)} / 10</strong></span><br/>
          <small style="color:#6C6562;">${escapeHtml(stay.availabilityLabel)}</small><br/>
          <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap;">
            <a href="${escapeHtml(gmapUrl)}" target="_blank" rel="noopener noreferrer">Google 地圖</a>
            <a href="${escapeHtml(stay.originalUrl)}" target="_blank" rel="noopener noreferrer">原訂房頁</a>
          </div>
        </div>
      `);

      marker.on('click', () => {
        setFocusedStay(stay.id, { panMap: false, scrollCard: true });
      });

      marker.addTo(markersLayer);
      markerByStayId[stay.id] = marker;
    });

    const focused = getStayById(state.focusedStayId);
    if (focused && (state.activeStage === 'all' || focused.stageId === state.activeStage)) {
      const nearbyLandmarks = DATA.landmarks.filter((l) => l.stageId === focused.stageId);
      nearbyLandmarks.forEach((lm) => {
        L.polyline(
          [
            [focused.lat, focused.lng],
            [lm.lat, lm.lng]
          ],
          {
            color: lm.category === '演唱會會場' ? '#A33C32' : '#4678C5',
            weight: 2.5,
            dashArray: '6, 6',
            opacity: 0.72
          }
        ).addTo(linesLayer);
      });
    }
  }

  function zoomMapToStage(stageId) {
    document.querySelectorAll('.region-zoom-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.stage === stageId);
    });
    if (!map || state.mapProvider === 'gmap') return;

    if (stageId === 'all') {
      const allPts = DATA.accommodations.map((s) => [s.lat, s.lng]);
      map.fitBounds(L.latLngBounds(allPts), {
        paddingTopLeft: [46, 40],
        paddingBottomRight: [96, 40]
      });
      return;
    }

    const pts = [
      ...DATA.accommodations.filter((s) => s.stageId === stageId).map((s) => [s.lat, s.lng]),
      ...DATA.landmarks.filter((l) => l.stageId === stageId).map((l) => [l.lat, l.lng])
    ];
    if (pts.length > 0) {
      map.fitBounds(L.latLngBounds(pts), {
        paddingTopLeft: [48, 42],
        paddingBottomRight: [96, 42],
        maxZoom: 14
      });
    }
  }

  function renderRouteDetailPanel() {
    const stay = getStayById(state.focusedStayId) || DATA.accommodations[0];
    const body = document.getElementById('routeDetailBody');
    const stageLandmarks = DATA.landmarks
      .filter((l) => l.stageId === stay.stageId)
      .map((lm) => ({
        ...lm,
        km: haversineKm(stay.lat, stay.lng, lm.lat, lm.lng)
      }))
      .sort((a, b) => a.km - b.km);

    const gmapUrl = `https://www.google.com/maps/search/?api=1&query=${stay.lat},${stay.lng}`;

    body.innerHTML = `
      <div class="route-focus-title">
        <strong>${escapeHtml(stay.code)}：${escapeHtml(stay.shortName)}</strong>
        <a class="btn-ext-link" href="${escapeHtml(gmapUrl)}" target="_blank" rel="noopener noreferrer">📍 開啟 Google 地圖</a>
      </div>
      <p style="margin:0 0 8px;color:var(--ink-muted);font-size:0.8rem;">
        座標：${stay.lat.toFixed(4)}, ${stay.lng.toFixed(4)}（${escapeHtml(stay.coordSource)}）
      </p>
      <div class="distance-pills">
        ${stageLandmarks
          .slice(0, 4)
          .map(
            (lm) => `
          <div class="dist-pill">
            <small>直線距離至 ${escapeHtml(lm.name.split('（')[0])}</small>
            <strong>約 ${formatDist(lm.km)}</strong>
          </div>
        `
          )
          .join('')}
      </div>
      <ul class="transit-list">
        ${stay.transitSummary
          .map(
            (t) => `<li><strong>${escapeHtml(t.target)}：</strong>${escapeHtml(t.detail)}</li>`
          )
          .join('')}
      </ul>
    `;
  }

  function setFocusedStay(stayId, { panMap = true, scrollCard = false } = {}) {
    state.focusedStayId = stayId;
    saveState();
    renderRouteDetailPanel();
    renderMapMarkers();

    if (state.mapProvider === 'gmap') {
      updateGoogleEmbedUrl();
    } else {
      const stay = getStayById(stayId);
      if (stay && map && panMap) {
        map.setView([stay.lat, stay.lng], 15, { animate: true });
        const m = markerByStayId[stayId];
        if (m) m.openPopup();
      }
    }

    document.querySelectorAll('.stay-card').forEach((card) => {
      card.classList.toggle('is-focused', card.dataset.stayId === stayId);
    });

    if (scrollCard) {
      const targetCard = document.querySelector(`.stay-card[data-stay-id="${stayId}"]`);
      if (targetCard) {
        targetCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }

  // ==================== Cards & Compare Table Rendering ====================
  function getVoteIcon(v) {
    if (v === 'like') return '❤️ 想選';
    if (v === 'maybe') return '👍 備案';
    if (v === 'skip') return '❌ 跳過';
    return '未投';
  }

  function getConsensusMeta(stayVotes) {
    const a = stayVotes.A;
    const b = stayVotes.B;
    if (a === 'like' && b === 'like') return { cls: 'both-like', text: '🎉 雙方都想選！' };
    if (a === 'like' || b === 'like') {
      if ((a === 'like' && b === 'skip') || (b === 'like' && a === 'skip')) {
        return { cls: 'split', text: '⚖️ 意見分歧' };
      }
      return { cls: 'one-like', text: '💛 有人想選' };
    }
    if (a === 'skip' && b === 'skip') return { cls: '', text: '✖ 雙方皆跳過' };
    if (a || b) return { cls: '', text: '📝 討論中' };
    return { cls: '', text: '💬 等待雙人投票' };
  }

  function facPillHtml(fac) {
    if (!fac) return '';
    let cls = 'unknown';
    let icon = '❓';
    if (fac.status === true) {
      cls = 'yes';
      icon = '✓';
    } else if (fac.status === 'paid' || fac.status === 'mini') {
      cls = 'paid';
      icon = '•';
    } else if (fac.status === false) {
      cls = 'no';
      icon = '✕';
    }
    return `<span class="fac-pill ${cls}">${icon} ${escapeHtml(fac.label)}</span>`;
  }

  function renderScorePanel(stay) {
    const sc = stay.scores;
    const dims = [
      { label: '房價 CP 值', val: sc.price, cls: 'fill-price' },
      { label: '交通便利性', val: sc.transit, cls: 'fill-transit' },
      { label: '設施完整度', val: sc.facilities, cls: 'fill-facilities' },
      { label: '評價口碑', val: sc.reviews, cls: 'fill-reviews' }
    ];

    return `
      <div class="score-panel" aria-label="0到10分四維評比">
        <div class="score-total-badge">
          <small>綜合評分</small>
          <div class="score-total-num">${sc.total.toFixed(1)}<span> /10</span></div>
        </div>
        <div class="score-bars-area">
          <div class="score-bars-grid">
            ${dims
              .map(
                (d) => `
              <div class="score-bar-row">
                <div class="score-bar-head">
                  <span>${d.label}</span>
                  <span>${d.val.toFixed(1)} / 10</span>
                </div>
                <div class="score-track">
                  <div class="score-fill ${d.cls}" style="width:${Math.min(100, d.val * 10)}%;"></div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
          <p class="score-summary-text">📌 評分說明：${escapeHtml(sc.summary)}</p>
        </div>
      </div>
    `;
  }

  function renderStayCard(stay) {
    const stage = getStageById(stay.stageId);
    const isChosen = state.selectedByStage[stay.stageId] === stay.id;
    const isFocused = state.focusedStayId === stay.id;
    const stayVotes = state.votes[stay.id] || { A: null, B: null };
    const myVote = stayVotes[state.activeCompanion];
    const consensus = getConsensusMeta(stayVotes);
    const noteText = state.notes[stay.id] || '';

    const singlePrice = formatDualPrice(
      stay.singleNightPriceTwd,
      stay.discountedPriceJpy || stay.singleNightPriceJpy
    );
    const totalPrice = formatDualPrice(stay.actualTotalTwd, stay.actualTotalJpy);
    const perPersonTotal = formatDualPrice(
      Math.round(stay.actualTotalTwd / DATA.guests),
      stay.actualTotalJpy ? Math.round(stay.actualTotalJpy / DATA.guests) : null
    );

    const availClass =
      stay.availabilityStatus === 'confirmed'
        ? 'confirmed'
        : stay.availabilityStatus === 'partial_sat_full'
          ? 'warn'
          : 'ok';

    const facKeys = [
      'privateBath',
      'bathtub',
      'wifi',
      'parking',
      'washer',
      'dryer',
      'kitchen',
      'elevator',
      'luggage',
      'selfCheckIn',
      'ac'
    ];

    const photoBlock = stay.photoUrl
      ? `
        <img
          src="${escapeHtml(stay.photoUrl)}"
          alt="${escapeHtml(stay.shortName)}"
          loading="lazy"
          referrerpolicy="no-referrer"
          onerror="this.style.display='none';this.nextElementSibling.style.display='flex';"
        />
        <div class="photo-fallback" style="display:none;">
          <span>🏠</span>
          <strong>${escapeHtml(stay.code)}</strong>
          <small>點擊右側連結看房源照片</small>
        </div>
      `
      : `
        <div class="photo-fallback">
          <span>🏠</span>
          <strong>${escapeHtml(stay.code)}</strong>
          <small>請點「原網址」查看房源實景照</small>
        </div>
      `;

    return `
      <article class="stay-card stage-${stay.stageId} ${isChosen ? 'is-chosen' : ''} ${isFocused ? 'is-focused' : ''}" data-stay-id="${stay.id}">
        <div class="stay-top-row">
          <div class="stay-photo-box">
            ${photoBlock}
            <span class="platform-tag">${escapeHtml(stay.platform)}</span>
          </div>

          <div class="stay-main-head">
            <div class="badge-row">
              <span class="code-badge">${escapeHtml(stay.code)}</span>
              <span class="avail-badge ${availClass}">${escapeHtml(stay.availabilityLabel)}</span>
              <span class="rating-badge">★ ${stay.rating.toFixed(2)}（${stay.reviewCount}則）</span>
            </div>
            <h3 class="stay-title">${escapeHtml(stay.name)}</h3>
            <p class="stay-sub">${escapeHtml(stay.propertyType)} ｜ ${escapeHtml(stay.roomConfig)} ｜ ${escapeHtml(stay.area)}</p>
            <p class="stay-sub">房東：${escapeHtml(stay.host)}</p>
          </div>
        </div>

        ${renderScorePanel(stay)}

        <div class="price-grid">
          <div class="price-box">
            <small>每晚均價（${escapeHtml(stay.singleNightQueryDate)}）</small>
            <strong>${escapeHtml(singlePrice.main)}</strong>
            <span class="sub-curr">${escapeHtml(singlePrice.sub)}</span>
          </div>
          <div class="price-box">
            <small>實住期間總額（${escapeHtml(stay.actualStayDate)}）</small>
            <strong>${escapeHtml(totalPrice.main)}</strong>
            <span class="sub-curr">${escapeHtml(totalPrice.sub)}</span>
          </div>
          <div class="price-box">
            <small>2 位成人分攤／每人總計</small>
            <strong>${escapeHtml(perPersonTotal.main)}</strong>
            <span class="sub-curr">${escapeHtml(perPersonTotal.sub)}</span>
          </div>
        </div>

        <p style="margin:8px 0 0;font-size:0.8rem;color:var(--ink-muted);">
          💰 ${escapeHtml(stay.priceNote)} ｜ 🧾 ${escapeHtml(stay.localTaxNote)}
        </p>

        <div class="checkin-rules-box" aria-label="Check-in 時間與報到規定">
          <div class="checkin-rules-head">
            <strong>🕒 Check-in 時間與報到規定</strong>
            <span class="time-pill pill-in">入住：${escapeHtml(stay.checkInRules ? stay.checkInRules.window : stay.checkIn)}</span>
            <span class="time-pill pill-out">退房：${escapeHtml(stay.checkInRules ? stay.checkInRules.checkOut : stay.checkOut)}</span>
            <span class="time-pill">免費取消：${escapeHtml(stay.cancellation)}</span>
          </div>
          <p class="checkin-rules-body">
            <strong>報到方式：</strong>${escapeHtml(stay.checkInRules ? stay.checkInRules.method : stay.checkIn)}<br/>
            <strong>規定備註：</strong>${escapeHtml(stay.checkInRules ? stay.checkInRules.notes : '')}
          </p>
        </div>

        ${
          stay.bikeRental
            ? `
          <div class="bike-rental-box" aria-label="佐賀市自行車租借資訊">
            <h4>🚲 佐賀市自行車租借資訊</h4>
            <p><strong>館內租借：</strong>${escapeHtml(stay.bikeRental.inHouse)}</p>
            <ul>
              ${stay.bikeRental.nearby.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
            </ul>
          </div>
        `
            : ''
        }

        <div class="card-two-cols">
          <div class="info-block">
            <h4>🚆 交通位置與周邊距離</h4>
            <ul class="mini-transit">
              ${stay.transitSummary
                .map(
                  (t) => `<li><strong>${escapeHtml(t.target)}：</strong>${escapeHtml(t.detail)}</li>`
                )
                .join('')}
            </ul>
          </div>

          <div class="info-block">
            <h4>🛋️ 設施與條件檢核</h4>
            <div class="facility-grid">
              ${facKeys.map((k) => facPillHtml(stay.facilities[k])).join('')}
            </div>
          </div>
        </div>

        <details class="pros-cons-details">
          <summary>💡 優缺點分析（亮點 ${stay.highlights.length} 項 ／ 留意 ${stay.cautions.length} 項）＆ 入退房規則</summary>
          <div class="pros-cons-grid">
            <div>
              <strong>✅ 推薦亮點</strong>
              <ul class="pros-list">
                ${stay.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('')}
              </ul>
            </div>
            <div>
              <strong>⚠️ 討論須留意</strong>
              <ul class="cons-list">
                ${stay.cautions.map((c) => `<li>${escapeHtml(c)}</li>`).join('')}
              </ul>
            </div>
          </div>
          <div class="rules-foot">
            🕒 入住：${escapeHtml(stay.checkIn)} ｜ 退房：${escapeHtml(stay.checkOut)} ｜ 免費取消：${escapeHtml(stay.cancellation)} ｜ 登記：${escapeHtml(stay.registration)}
          </div>
        </details>

        <!-- 醒目票選與最終決定專區 -->
        <div class="vote-panel-box">
          <div class="vote-panel-header">
            <div class="vote-panel-title">
              <span>🗳️ 旅伴票選區</span>
              <span class="consensus-tag ${consensus.cls}">${escapeHtml(consensus.text)}</span>
            </div>
            <div class="inline-who-switch" role="group" aria-label="直接切換投票人">
              <span>替誰投：</span>
              <button type="button" class="mini-who-btn ${state.activeCompanion === 'A' ? 'active' : ''}" data-action="switch-who" data-companion="A">旅伴 A</button>
              <button type="button" class="mini-who-btn ${state.activeCompanion === 'B' ? 'active' : ''}" data-action="switch-who" data-companion="B">旅伴 B</button>
            </div>
          </div>

          <div class="vote-panel-body">
            <div class="vote-buttons-row" role="group" aria-label="旅伴 ${state.activeCompanion} 投票選項">
              <button type="button" class="vote-btn ${myVote === 'like' ? 'active' : ''}" data-action="vote" data-stay="${stay.id}" data-vote="like">
                ${myVote === 'like' ? '✓ ' : ''}❤️ 想選這間
              </button>
              <button type="button" class="vote-btn ${myVote === 'maybe' ? 'active' : ''}" data-action="vote" data-stay="${stay.id}" data-vote="maybe">
                ${myVote === 'maybe' ? '✓ ' : ''}👍 列入備案
              </button>
              <button type="button" class="vote-btn ${myVote === 'skip' ? 'active' : ''}" data-action="vote" data-stay="${stay.id}" data-vote="skip">
                ${myVote === 'skip' ? '✓ ' : ''}❌ 先跳過
              </button>
            </div>

            <div class="ab-status-and-actions">
              <div class="dual-vote-pills">
                <span class="ab-pill pill-a">旅伴 A：${escapeHtml(getVoteIcon(stayVotes.A))}</span>
                <span class="ab-pill pill-b">旅伴 B：${escapeHtml(getVoteIcon(stayVotes.B))}</span>
              </div>

              <div class="card-action-btns">
                <button type="button" class="btn-select-stay ${isChosen ? 'selected' : ''}" data-action="choose" data-stay="${stay.id}">
                  ${isChosen ? `✅ 已選為 ${escapeHtml(stage.shortLabel)} 最終決定` : `⭐ 設為 ${escapeHtml(stage.shortLabel)} 最終決定`}
                </button>
                <button type="button" class="btn-map-focus" data-action="focus-map" data-stay="${stay.id}">
                  🗺️ 在地圖查看
                </button>
                <a class="btn-ext-link" href="${escapeHtml(stay.originalUrl)}" target="_blank" rel="noopener noreferrer">
                  ↗ 原網址
                </a>
                ${
                  stay.actualCheckUrl !== stay.originalUrl
                    ? `<a class="btn-ext-link" href="${escapeHtml(stay.actualCheckUrl)}" target="_blank" rel="noopener noreferrer" title="以實際連住日期開啟預訂頁">📅 查實際兩晚</a>`
                    : ''
                }
              </div>
            </div>

            <input
              type="text"
              class="note-input"
              data-action="note"
              data-stay="${stay.id}"
              value="${escapeHtml(noteText)}"
              placeholder="寫下你們對這間的討論備註（自動存於本機）…"
              aria-label="${escapeHtml(stay.code)} 討論備註"
            />
          </div>
        </div>
      </article>
    `;
  }

  function renderCompareGroup(stage, stays) {
    if (stays.length === 0) return '';
    const rows = [
      {
        label: '綜合評分 (0–10)',
        render: (s) =>
          `<strong>${s.scores.total.toFixed(1)} / 10</strong><br><small>價${s.scores.price} · 交${s.scores.transit} · 設${s.scores.facilities} · 評${s.scores.reviews}</small>`
      },
      {
        label: '實住總價／均價',
        render: (s) => {
          const single = formatDualPrice(s.singleNightPriceTwd, s.discountedPriceJpy || s.singleNightPriceJpy);
          const total = formatDualPrice(s.actualTotalTwd, s.actualTotalJpy);
          return `<strong>${escapeHtml(total.main)}</strong>（${s.stayNights}晚）<br><small>均價 ${escapeHtml(single.main)}/晚</small>`;
        }
      },
      {
        label: '平台星等',
        render: (s) => `★ ${s.rating.toFixed(2)}（${s.reviewCount}則）`
      },
      {
        label: '房型／床位',
        render: (s) => escapeHtml(s.roomConfig)
      },
      {
        label: '衛浴／浴缸',
        render: (s) => `${escapeHtml(s.facilities.privateBath.label)}<br><small>${escapeHtml(s.facilities.bathtub.label)}</small>`
      },
      {
        label: '停車／寄放行李',
        render: (s) => `${escapeHtml(s.facilities.parking.label)}<br><small>${escapeHtml(s.facilities.luggage.label)}</small>`
      },
      {
        label: 'Wi-Fi／洗衣',
        render: (s) => `${escapeHtml(s.facilities.wifi.label)}<br><small>${escapeHtml(s.facilities.washer.label)}</small>`
      },
      {
        label: 'Check-in／退房規定',
        render: (s) => {
          const r = s.checkInRules;
          if (!r) return `IN ${escapeHtml(s.checkIn)}<br><small>OUT ${escapeHtml(s.checkOut)}</small>`;
          return `<strong>IN ${escapeHtml(r.window)} ／ OUT ${escapeHtml(r.checkOut)}</strong><br><small>${escapeHtml(r.method)}</small><br><small style="color:#6C6562;">${escapeHtml(r.notes)}</small>`;
        }
      },
      ...(stays.some((s) => s.bikeRental)
        ? [
            {
              label: '🚲 自行車租借',
              render: (s) =>
                s.bikeRental
                  ? `<small>${escapeHtml(s.bikeRental.inHouse)}</small>`
                  : '<small>—</small>'
            }
          ]
        : []),
      {
        label: '主要交通',
        render: (s) =>
          s.transitSummary
            .slice(0, 2)
            .map((t) => `• <b>${escapeHtml(t.target)}</b>：${escapeHtml(t.detail)}`)
            .join('<br>')
      },
      {
        label: '旅伴票選／決定',
        render: (s) => {
          const v = state.votes[s.id] || {};
          const chosen = state.selectedByStage[s.stageId] === s.id;
          return `A: ${escapeHtml(getVoteIcon(v.A))} ｜ B: ${escapeHtml(getVoteIcon(v.B))}<br><button type="button" class="btn-select-stay ${chosen ? 'selected' : ''}" data-action="choose" data-stay="${s.id}" style="margin-top:6px;">${chosen ? '✅ 已選定' : '⭐ 選這間'}</button>`;
        }
      }
    ];

    return `
      <div class="compare-group">
        <div class="compare-group-head" style="background:${stage.color};">
          <span>${escapeHtml(stage.label)}（${escapeHtml(stage.dates)}）</span>
          <small>${escapeHtml(stage.queryNote)}</small>
        </div>
        <div class="compare-scroll">
          <table class="compare-table">
            <thead>
              <tr>
                <th>比較項目</th>
                ${stays
                  .map(
                    (s) =>
                      `<th><strong>${escapeHtml(s.code)}</strong><br><small>${escapeHtml(s.shortName)}</small><br><a href="${escapeHtml(s.originalUrl)}" target="_blank" rel="noopener noreferrer">↗ 原網頁</a></th>`
                  )
                  .join('')}
              </tr>
            </thead>
            <tbody>
              ${rows
                .map(
                  (r) => `
                <tr>
                  <td>${r.label}</td>
                  ${stays.map((s) => `<td>${r.render(s)}</td>`).join('')}
                </tr>
              `
                )
                .join('')}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderListings() {
    const container = document.getElementById('listingsContainer');
    const stays = getFilteredStays();

    if (stays.length === 0) {
      container.innerHTML = `
        <div class="info-block" style="text-align:center;padding:24px;">
          <p style="margin:0 0 10px;font-weight:700;">沒有符合目前篩選條件的住宿</p>
          <button type="button" class="btn-primary" id="clearFiltersInlineBtn">清除所有篩選條件</button>
        </div>
      `;
      const clearBtn = document.getElementById('clearFiltersInlineBtn');
      if (clearBtn) {
        clearBtn.addEventListener('click', () => {
          state.activeFilters = [];
          document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
          saveState();
          renderListings();
        });
      }
      return;
    }

    const stagesToRender =
      state.activeStage === 'all'
        ? DATA.stages
        : DATA.stages.filter((st) => st.id === state.activeStage);

    if (state.viewMode === 'compare') {
      container.innerHTML = stagesToRender
        .map((st) => renderCompareGroup(st, stays.filter((s) => s.stageId === st.id)))
        .join('');
      return;
    }

    container.innerHTML = stagesToRender
      .map((stage) => {
        const groupStays = stays.filter((s) => s.stageId === stage.id);
        if (groupStays.length === 0) return '';
        return `
          <div class="stage-section-header">
            <div class="stage-section-title">
              <span class="stage-color-dot" style="background:${stage.color};"></span>
              <span>${escapeHtml(stage.label)}（${escapeHtml(stage.dates)} · ${stage.nights} 晚）</span>
            </div>
            <span class="stage-section-note">${escapeHtml(stage.queryNote)}</span>
          </div>
          ${groupStays.map(renderStayCard).join('')}
        `;
      })
      .join('');
  }

  // ==================== Summary Modal & Shareable Text ====================
  function buildShareableSummaryText() {
    const { totalTwd, totalJpy, hasEstimated, breakdown } = calculateSelectedTotals();
    const lines = [
      '【佐賀 × 福岡 7天6夜住宿討論摘要】',
      `日期：${DATA.dateRange}（2 位成人｜參考匯率 ${DATA.exchangeRate}）`,
      ''
    ];

    breakdown.forEach(({ stage, stay, twd, jpy }) => {
      if (stay) {
        lines.push(`■ ${stage.label}（${stage.dates}）：已選【${stay.code}】${stay.shortName}（綜合 ${stay.scores.total.toFixed(1)}/10）`);
        lines.push(
          `  費用：$${formatNum(twd)} TWD（約 ¥${formatNum(jpy)}）｜狀態：${stay.availabilityLabel}`
        );
        lines.push(`  連結：${stay.originalUrl}`);
      } else {
        lines.push(`■ ${stage.label}（${stage.dates}）：尚未決定`);
        const stageStays = DATA.accommodations.filter((a) => a.stageId === stage.id);
        stageStays.forEach((cand) => {
          const v = state.votes[cand.id] || {};
          const note = state.notes[cand.id] ? `｜備註：${state.notes[cand.id]}` : '';
          lines.push(
            `  - ${cand.code}（總評 ${cand.scores.total.toFixed(1)}/10 · $${formatNum(cand.actualTotalTwd)}/${cand.stayNights}晚）：A[${getVoteIcon(v.A)}] / B[${getVoteIcon(v.B)}]${note}`
          );
        });
      }
      if (stay && state.notes[stay.id]) {
        lines.push(`  討論備註：${state.notes[stay.id]}`);
      }
      lines.push('');
    });

    lines.push(
      `💰 目前已選住宿合計：${hasEstimated ? '約 ' : ''}$${formatNum(totalTwd)} TWD（約 ¥${formatNum(totalJpy)} JPY）｜每人約 $${formatNum(Math.round(totalTwd / DATA.guests))} TWD`
    );
    return lines.join('\n');
  }

  function renderSummaryModal() {
    const { totalTwd, totalJpy, count, hasEstimated, breakdown } = calculateSelectedTotals();
    const body = document.getElementById('summaryModalBody');

    body.innerHTML = `
      ${breakdown
        .map(({ stage, stay, twd, jpy }) => {
          if (!stay) {
            return `
              <div class="summary-row">
                <div>
                  <strong>${escapeHtml(stage.label)}（${escapeHtml(stage.dates)}）</strong>
                  <div style="font-size:0.82rem;color:var(--coral-deep);">尚未選擇決定住宿，請回主頁點選「⭐ 設為最終決定」</div>
                </div>
                <span>—</span>
              </div>
            `;
          }
          const price = formatDualPrice(twd, jpy);
          return `
            <div class="summary-row">
              <div>
                <strong>${escapeHtml(stage.label)}：${escapeHtml(stay.code)}｜${escapeHtml(stay.shortName)}</strong>
                <div style="font-size:0.8rem;color:var(--ink-muted);">
                  綜合 ${stay.scores.total.toFixed(1)}/10 ｜ ${escapeHtml(stay.availabilityLabel)} ｜ ${escapeHtml(stay.facilities.parking.label)}
                </div>
              </div>
              <div style="text-align:right;">
                <strong>${escapeHtml(price.main)}</strong>
                <div style="font-size:0.76rem;color:var(--ink-muted);">${escapeHtml(price.sub)}</div>
              </div>
            </div>
          `;
        })
        .join('')}

      <div class="summary-total-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <strong>已選 ${count} / 4 段住宿合計（${DATA.guests} 位成人）</strong>
            <div style="font-size:0.82rem;">每人分攤：${hasEstimated ? '約 ' : ''}$${formatNum(Math.round(totalTwd / DATA.guests))} TWD（約 ¥${formatNum(Math.round(totalJpy / DATA.guests))} JPY）</div>
          </div>
          <div style="text-align:right;">
            <strong style="font-size:1.2rem;">${hasEstimated ? '約 ' : ''}$${formatNum(totalTwd)} TWD</strong>
            <div style="font-size:0.82rem;">約 ¥${formatNum(totalJpy)} JPY</div>
          </div>
        </div>
      </div>
    `;
  }

  // ==================== Google Sheets Cloud Sync ====================
  function isValidGasUrl(url) {
    if (!url || typeof url !== 'string') return false;
    const trimmed = url.trim();
    return (
      /^https:\/\/script\.google\.com\/(?:a\/macros\/[^/]+\/)?macros\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/i.test(trimmed) ||
      /^https:\/\/script\.google\.com\/a\/macros\/[^/]+\/s\/[A-Za-z0-9_-]+\/exec(\?.*)?$/i.test(trimmed) ||
      /^http:\/\/(127\.0\.0\.1|localhost):\d+(\/.*)?$/i.test(trimmed)
    );
  }

  function isLocalOnlyUrl(urlStr) {
    return /^https?:\/\/(127\.0\.0\.1|localhost)(:\d+)?(\/|$)/i.test(urlStr) || /^file:/i.test(urlStr);
  }

  function updateSharePreviewUi() {
    const shareBox = document.getElementById('shareSectionBox');
    const publicInput = document.getElementById('publicSiteUrlInput');
    const previewInput = document.getElementById('shareUrlPreview');
    const localWarn = document.getElementById('shareLocalWarning');

    if (publicInput && document.activeElement !== publicInput) {
      publicInput.value = state.publicSiteUrl || '';
    }

    if (!state.gasUrl) {
      if (shareBox) shareBox.hidden = true;
      return;
    }

    if (shareBox) shareBox.hidden = false;
    const shareUrl = buildCloudShareLink();
    if (previewInput) previewInput.value = shareUrl;
    if (localWarn) localWarn.hidden = !isLocalOnlyUrl(shareUrl);
  }

  function updateCloudStatusUi() {
    const statusBtn = document.getElementById('cloudSyncStatusBtn');
    const refreshBtn = document.getElementById('cloudSyncNowBtn');
    const modalStatus = document.getElementById('cloudModalStatus');
    const disconnectBtn = document.getElementById('disconnectGasBtn');
    const modalShareBtn = document.getElementById('modalShareLinkBtn');
    const urlInput = document.getElementById('gasUrlInput');

    if (urlInput && document.activeElement !== urlInput) {
      urlInput.value = state.gasUrl || '';
    }

    if (!state.gasUrl) {
      cloudStatusState = 'off';
      if (statusBtn) {
        statusBtn.className = 'cloud-status-btn sync-off';
        statusBtn.textContent = '☁️ 雲端未設定';
      }
      if (refreshBtn) refreshBtn.hidden = true;
      if (disconnectBtn) disconnectBtn.hidden = true;
      if (modalShareBtn) modalShareBtn.hidden = true;
      if (modalStatus) modalStatus.textContent = '目前狀態：尚未設定（僅存於本機瀏覽器）';
      updateSharePreviewUi();
      return;
    }

    if (refreshBtn) refreshBtn.hidden = false;
    if (disconnectBtn) disconnectBtn.hidden = false;
    if (modalShareBtn) modalShareBtn.hidden = false;

    const timeLabel = state.lastCloudSyncAt
      ? new Date(state.lastCloudSyncAt).toLocaleTimeString('zh-TW', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        })
      : '';

    if (cloudStatusState === 'busy') {
      if (statusBtn) {
        statusBtn.className = 'cloud-status-btn sync-busy';
        statusBtn.textContent = '☁️ 同步中…';
      }
      if (modalStatus) modalStatus.textContent = '目前狀態：正在與 Google 試算表同步…';
    } else if (cloudStatusState === 'err') {
      if (statusBtn) {
        statusBtn.className = 'cloud-status-btn sync-err';
        statusBtn.textContent = '⚠️ 雲端暫時失敗';
      }
      if (modalStatus) {
        modalStatus.textContent = `同步失敗：${cloudErrorMsg || '請確認網址與部署權限設為「所有人」'}（資料已暫存本機）`;
      }
    } else {
      cloudStatusState = 'ok';
      if (statusBtn) {
        statusBtn.className = 'cloud-status-btn sync-ok';
        statusBtn.textContent = timeLabel ? `☁️ 已同步 ${timeLabel}` : '☁️ 雲端已連線';
      }
      if (modalStatus) {
        modalStatus.textContent = `目前狀態：已連線 Google 試算表${timeLabel ? `（最後同步：${timeLabel}）` : ''}`;
      }
    }
    updateSharePreviewUi();
  }

  function buildCloudPayload() {
    const stays = {};
    DATA.accommodations.forEach((s) => {
      const v = state.votes[s.id] || { A: null, B: null };
      const vt = state.votesTs[s.id] || { A: 0, B: 0 };
      stays[s.id] = {
        A: v.A || null,
        A_ts: Number(vt.A) || 0,
        B: v.B || null,
        B_ts: Number(vt.B) || 0,
        note: state.notes[s.id] || '',
        note_ts: Number(state.notesTs[s.id]) || 0
      };
    });

    const stages = {};
    DATA.stages.forEach((st) => {
      stages[st.id] = {
        stayId: state.selectedByStage[st.id] || null,
        ts: Number(state.selectedTs[st.id]) || 0
      };
    });

    const catalog = {
      stages: DATA.stages.map((st) => ({
        id: st.id,
        label: `${st.label}（${st.dates}）`
      })),
      stays: DATA.accommodations.map((s) => ({
        id: s.id,
        stageLabel: getStageById(s.stageId).shortLabel,
        code: s.code,
        name: s.shortName,
        totalTwd: s.actualTotalTwd,
        score: s.scores.total,
        url: s.originalUrl
      }))
    };

    return { action: 'sync', catalog, stays, stages };
  }

  function mergeCloudResponse(res) {
    let changed = false;
    const remoteStays = res.stays || {};
    const remoteStages = res.stages || {};

    DATA.accommodations.forEach((s) => {
      const r = remoteStays[s.id];
      if (!r) return;
      const curV = state.votes[s.id] || { A: null, B: null };
      const curVt = state.votesTs[s.id] || { A: 0, B: 0 };

      if ((Number(r.A_ts) || 0) > (Number(curVt.A) || 0)) {
        curV.A = r.A || null;
        curVt.A = Number(r.A_ts) || 0;
        changed = true;
      }
      if ((Number(r.B_ts) || 0) > (Number(curVt.B) || 0)) {
        curV.B = r.B || null;
        curVt.B = Number(r.B_ts) || 0;
        changed = true;
      }
      state.votes[s.id] = curV;
      state.votesTs[s.id] = curVt;

      if ((Number(r.note_ts) || 0) > (Number(state.notesTs[s.id]) || 0)) {
        state.notes[s.id] = String(r.note || '');
        state.notesTs[s.id] = Number(r.note_ts) || 0;
        changed = true;
      }
    });

    DATA.stages.forEach((st) => {
      const rs = remoteStages[st.id];
      if (!rs) return;
      if ((Number(rs.ts) || 0) > (Number(state.selectedTs[st.id]) || 0)) {
        state.selectedByStage[st.id] = rs.stayId || null;
        state.selectedTs[st.id] = Number(rs.ts) || 0;
        changed = true;
      }
    });

    return changed;
  }

  function hasLocalNewerThanRemote(res) {
    const remoteStays = (res && res.stays) || {};
    const remoteStages = (res && res.stages) || {};

    const stayNewer = DATA.accommodations.some((s) => {
      const r = remoteStays[s.id] || {};
      const vt = state.votesTs[s.id] || { A: 0, B: 0 };
      const noteTs = Number(state.notesTs[s.id]) || 0;
      return (
        (Number(vt.A) || 0) > (Number(r.A_ts) || 0) ||
        (Number(vt.B) || 0) > (Number(r.B_ts) || 0) ||
        noteTs > (Number(r.note_ts) || 0)
      );
    });
    if (stayNewer) return true;

    return DATA.stages.some((st) => {
      const rs = remoteStages[st.id] || {};
      return (Number(state.selectedTs[st.id]) || 0) > (Number(rs.ts) || 0);
    });
  }

  function applyCloudStateToUi(shouldRender) {
    if (!shouldRender) {
      renderBudgetSummary();
      return;
    }

    const activeEl = document.activeElement;
    const activeNoteStay =
      activeEl && activeEl.dataset && activeEl.dataset.action === 'note'
        ? activeEl.dataset.stay
        : null;
    const activeSelStart = activeNoteStay ? activeEl.selectionStart : null;
    const activeSelEnd = activeNoteStay ? activeEl.selectionEnd : null;

    renderBudgetSummary();
    renderListings();
    renderMapMarkers();

    if (activeNoteStay) {
      const restored = document.querySelector(`input[data-action="note"][data-stay="${activeNoteStay}"]`);
      if (restored) {
        restored.focus();
        if (activeSelStart != null) restored.setSelectionRange(activeSelStart, activeSelEnd);
      }
    }
  }

  async function syncWithCloud({ push = false, silent = true, forceRender = false } = {}) {
    if (!state.gasUrl) return;
    if (syncInFlight) {
      if (push) pendingPush = true;
      return;
    }

    syncInFlight = true;
    const shouldPush = push || pendingPush;
    pendingPush = false;
    cloudStatusState = 'busy';
    updateCloudStatusUi();

    try {
      let resp;
      if (shouldPush) {
        resp = await fetch(state.gasUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(buildCloudPayload())
        });
      } else {
        const sep = state.gasUrl.includes('?') ? '&' : '?';
        resp = await fetch(`${state.gasUrl}${sep}action=get&t=${Date.now()}`, {
          method: 'GET'
        });
      }

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const data = await resp.json();
      if (!data || !data.ok) {
        throw new Error((data && data.error) || '回傳格式錯誤');
      }

      const changed = mergeCloudResponse(data);
      state.lastCloudSyncAt = Date.now();
      saveState();
      applyCloudStateToUi(changed || forceRender);

      // 若試算表剛建立尚未初始化，或本機仍有較新的離線變更，立刻推送上去合併寫入
      const remoteEmpty = !data.stays || Object.keys(data.stays).length === 0;
      if (!shouldPush && (remoteEmpty || !data.stays[DATA.accommodations[0].id] || hasLocalNewerThanRemote(data))) {
        syncInFlight = false;
        await syncWithCloud({ push: true, silent, forceRender: changed || forceRender });
        return;
      }

      cloudStatusState = 'ok';
      cloudErrorMsg = '';
      updateCloudStatusUi();
      if (!silent) showToast('已與 Google 試算表完成雙向同步！');
    } catch (err) {
      cloudStatusState = 'err';
      cloudErrorMsg = err && err.message ? err.message : '網路錯誤';
      updateCloudStatusUi();
      if (!silent) showToast(`雲端同步失敗：${cloudErrorMsg}`);
    } finally {
      syncInFlight = false;
      if (pendingPush) {
        syncWithCloud({ push: true, silent: true });
      }
    }
  }

  function scheduleCloudPush(delayMs = 150) {
    if (!state.gasUrl) return;
    pendingPush = true;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      syncWithCloud({ push: true, silent: true });
    }, delayMs);
  }

  function buildCloudShareLink() {
    if (!state.gasUrl) return '';
    let base = '';
    const custom = (state.publicSiteUrl || '').trim();
    if (/^https?:\/\/.+/i.test(custom)) {
      base = custom;
    } else if (/^https?:/i.test(window.location.protocol)) {
      base = window.location.origin + window.location.pathname;
    } else {
      base = window.location.href.split('?')[0].split('#')[0];
    }

    let u;
    try {
      u = new URL(base);
    } catch {
      return '';
    }
    u.search = '';
    u.hash = '';

    // 優先使用簡潔的 ?sid=<部署ID>，避免 LINE／通訊軟體誤截或顯示 %3A%2F%2F
    const m = state.gasUrl.trim().match(/^https:\/\/script\.google\.com\/macros\/s\/([A-Za-z0-9_-]+)\/exec(\?.*)?$/i);
    if (m && m[1]) {
      u.searchParams.set('sid', m[1]);
    } else {
      u.searchParams.set('sync', state.gasUrl.trim());
    }
    return u.toString();
  }

  function initCloudSyncFromUrl() {
    try {
      const params = new URLSearchParams(window.location.search);
      const sidParam = params.get('sid');
      const syncParam = params.get('sync');

      let resolvedUrl = '';
      if (sidParam && /^[A-Za-z0-9_-]+$/.test(sidParam.trim())) {
        resolvedUrl = `https://script.google.com/macros/s/${sidParam.trim()}/exec`;
      } else if (syncParam && isValidGasUrl(syncParam)) {
        resolvedUrl = syncParam.trim();
      }

      if (resolvedUrl && state.gasUrl !== resolvedUrl) {
        state.gasUrl = resolvedUrl;
        saveState();
        showToast('已自動套用分享網址中的 Google 試算表同步設定！');
      }
    } catch {
      // 忽略網址解析錯誤
    }
  }

  // ==================== Event Bindings ====================
  function setActiveCompanion(who) {
    state.activeCompanion = who;
    document.querySelectorAll('.companion-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.companion === who);
    });
    saveState();
    renderListings();
    showToast(`已切換為「旅伴 ${who}」投票視角`);
  }

  function bindEvents() {
    document.querySelectorAll('.companion-btn').forEach((btn) => {
      btn.addEventListener('click', () => setActiveCompanion(btn.dataset.companion));
    });

    document.getElementById('toggleBudgetBtn').addEventListener('click', () => {
      state.showBudget = !state.showBudget;
      saveState();
      renderBudgetSummary();
    });

    document.getElementById('toggleLandmarksBtn').addEventListener('click', (e) => {
      state.showLandmarks = !state.showLandmarks;
      e.currentTarget.classList.toggle('active', state.showLandmarks);
      e.currentTarget.setAttribute('aria-pressed', String(state.showLandmarks));
      saveState();
      renderMapMarkers();
    });

    document.getElementById('fitAllBtn').addEventListener('click', () => {
      zoomMapToStage('all');
    });

    document.querySelectorAll('.region-zoom-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        zoomMapToStage(btn.dataset.stage);
      });
    });

    document.querySelectorAll('.provider-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mapProvider = btn.dataset.provider;
        saveState();
        syncProviderButtons();
        applyTileProvider(state.mapProvider);
        if (state.mapProvider !== 'gmap') {
          zoomMapToStage(state.activeStage);
        }
      });
    });

    document.getElementById('routeToggleBtn').addEventListener('click', (e) => {
      const btn = e.currentTarget;
      const body = document.getElementById('routeDetailBody');
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      body.hidden = expanded;
    });

    document.querySelectorAll('.stage-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        const nextStage = tab.dataset.stage;
        state.activeStage = nextStage;

        document.querySelectorAll('.stage-tab').forEach((t) => {
          const active = t.dataset.stage === nextStage;
          t.classList.toggle('active', active);
          t.setAttribute('aria-selected', String(active));
        });

        tab.classList.remove('bouncing');
        void tab.offsetWidth;
        tab.classList.add('bouncing');

        updateStageMiniIllust(nextStage, true);
        if (nextStage !== 'all') {
          const firstInStage = DATA.accommodations.find((a) => a.stageId === nextStage);
          if (firstInStage) state.focusedStayId = firstInStage.id;
        }
        saveState();
        renderListings();
        renderRouteDetailPanel();
        renderMapMarkers();
        zoomMapToStage(nextStage);
        if (state.mapProvider === 'gmap') updateGoogleEmbedUrl();
      });
    });

    document.querySelectorAll('.view-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.viewMode = btn.dataset.view;
        document.querySelectorAll('.view-btn').forEach((b) => {
          b.classList.toggle('active', b.dataset.view === state.viewMode);
        });
        saveState();
        renderListings();
      });
    });

    document.querySelectorAll('.filter-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const key = chip.dataset.filter;
        if (state.activeFilters.includes(key)) {
          state.activeFilters = state.activeFilters.filter((k) => k !== key);
          chip.classList.remove('active');
        } else {
          state.activeFilters.push(key);
          chip.classList.add('active');
        }
        saveState();
        renderListings();
      });
    });

    document.getElementById('sortSelect').addEventListener('change', (e) => {
      state.sortBy = e.target.value;
      saveState();
      renderListings();
    });

    document.getElementById('currencyToggleBtn').addEventListener('click', (e) => {
      state.currency = state.currency === 'TWD' ? 'JPY' : 'TWD';
      e.currentTarget.innerHTML = `幣別：<strong>${state.currency} 為主</strong>`;
      saveState();
      renderBudgetSummary();
      renderListings();
      renderMapMarkers();
    });

    const listingsEl = document.getElementById('listingsContainer');
    listingsEl.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-action]');
      if (!btn) return;
      const action = btn.dataset.action;

      if (action === 'switch-who') {
        setActiveCompanion(btn.dataset.companion);
        return;
      }

      const stayId = btn.dataset.stay;
      const stay = getStayById(stayId);
      if (!stay) return;

      if (action === 'vote') {
        const voteVal = btn.dataset.vote;
        const current = state.votes[stayId] || { A: null, B: null };
        const currentTs = state.votesTs[stayId] || { A: 0, B: 0 };
        current[state.activeCompanion] = current[state.activeCompanion] === voteVal ? null : voteVal;
        currentTs[state.activeCompanion] = Date.now();
        state.votes[stayId] = current;
        state.votesTs[stayId] = currentTs;
        saveState();
        renderBudgetSummary();
        renderListings();
        scheduleCloudPush(80);
        showToast(`已更新「旅伴 ${state.activeCompanion}」對 ${stay.code} 的投票`);
      } else if (action === 'choose') {
        const currentChosen = state.selectedByStage[stay.stageId];
        state.selectedByStage[stay.stageId] = currentChosen === stayId ? null : stayId;
        state.selectedTs[stay.stageId] = Date.now();
        saveState();
        renderBudgetSummary();
        renderListings();
        renderMapMarkers();
        scheduleCloudPush(80);
        showToast(
          state.selectedByStage[stay.stageId]
            ? `已選定 ${stay.code} 為 ${getStageById(stay.stageId).shortLabel} 住宿`
            : `已取消選定 ${stay.code}`
        );
      } else if (action === 'focus-map') {
        setFocusedStay(stayId, { panMap: true, scrollCard: false });
        if (window.innerWidth <= 1060) {
          document.getElementById('mappanel').scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    });

    listingsEl.addEventListener('input', (e) => {
      const input = e.target.closest('input[data-action="note"]');
      if (!input) return;
      state.notes[input.dataset.stay] = input.value;
      state.notesTs[input.dataset.stay] = Date.now();
      saveState();
      scheduleCloudPush(700);
    });

    listingsEl.addEventListener('focusout', (e) => {
      const input = e.target.closest('input[data-action="note"]');
      if (!input) return;
      if (pendingPush) scheduleCloudPush(50);
    });

    const dockToggle = document.getElementById('dockToggleBtn');
    const dockMenu = document.getElementById('dockMenu');

    dockToggle.addEventListener('click', () => {
      const open = dockMenu.hidden;
      dockMenu.hidden = !open;
      dockToggle.setAttribute('aria-expanded', String(open));
    });

    function openSummaryModal() {
      renderSummaryModal();
      document.getElementById('summaryModal').hidden = false;
      dockMenu.hidden = true;
      dockToggle.setAttribute('aria-expanded', 'false');
    }

    function closeSummaryModal() {
      document.getElementById('summaryModal').hidden = true;
    }

    document.getElementById('quickSummaryBtn').addEventListener('click', openSummaryModal);
    document.getElementById('openSummaryModalBtn').addEventListener('click', openSummaryModal);
    document.getElementById('closeSummaryModalBtn').addEventListener('click', closeSummaryModal);
    document.getElementById('modalCloseBtn2').addEventListener('click', closeSummaryModal);
    document.getElementById('summaryModal').addEventListener('click', (e) => {
      if (e.target.id === 'summaryModal') closeSummaryModal();
    });

    async function copyDiscussionSummary() {
      const text = buildShareableSummaryText();
      try {
        await navigator.clipboard.writeText(text);
        showToast('已複製 LINE／文字討論摘要到剪貼簿！');
      } catch {
        prompt('請手動複製下方討論摘要：', text);
      }
      dockMenu.hidden = true;
      dockToggle.setAttribute('aria-expanded', 'false');
    }

    document.getElementById('copyMarkdownBtn').addEventListener('click', copyDiscussionSummary);
    document.getElementById('modalCopyBtn').addEventListener('click', copyDiscussionSummary);

    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob(
        [
          JSON.stringify(
            {
              exportedAt: new Date().toISOString(),
              selectedByStage: state.selectedByStage,
              votes: state.votes,
              notes: state.notes
            },
            null,
            2
          )
        ],
        { type: 'application/json' }
      );
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'saga-fukuoka-stays-discussion.json';
      a.click();
      URL.revokeObjectURL(a.href);
      showToast('已匯出投票與討論筆記 JSON');
      dockMenu.hidden = true;
    });

    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          const now = Date.now();
          if (parsed.selectedByStage) {
            state.selectedByStage = parsed.selectedByStage;
            DATA.stages.forEach((st) => {
              state.selectedTs[st.id] = now;
            });
          }
          if (parsed.votes) {
            state.votes = parsed.votes;
            Object.keys(parsed.votes).forEach((id) => {
              state.votesTs[id] = { A: now, B: now };
            });
          }
          if (parsed.notes) {
            state.notes = parsed.notes;
            Object.keys(parsed.notes).forEach((id) => {
              state.notesTs[id] = now;
            });
          }
          saveState();
          renderBudgetSummary();
          renderListings();
          renderMapMarkers();
          scheduleCloudPush(80);
          showToast('已成功匯入旅伴投票與筆記！');
        } catch {
          showToast('JSON 格式有誤，匯入失敗');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
      dockMenu.hidden = true;
    });

    document.getElementById('resetDataBtn').addEventListener('click', () => {
      const msg = state.gasUrl
        ? '確定要清除所有投票、備註與自訂選擇（保留嬉野已訂住宿，並同步清除 Google 試算表紀錄）嗎？'
        : '確定要清除所有投票、備註與自訂選擇（保留嬉野已訂住宿）嗎？';
      if (!confirm(msg)) return;
      const keepGasUrl = state.gasUrl;
      const now = Date.now();
      state = structuredClone(defaultState);
      state.gasUrl = keepGasUrl;
      if (keepGasUrl) {
        DATA.accommodations.forEach((s) => {
          state.votesTs[s.id] = { A: now, B: now };
          state.notesTs[s.id] = now;
        });
        DATA.stages.forEach((st) => {
          state.selectedTs[st.id] = now;
        });
      }
      saveState();
      syncUiControls();
      renderBudgetSummary();
      renderListings();
      renderRouteDetailPanel();
      renderMapMarkers();
      zoomMapToStage(state.activeStage);
      updateCloudStatusUi();
      if (keepGasUrl) scheduleCloudPush(50);
      showToast('已重置投票與討論筆記');
      dockMenu.hidden = true;
    });

    // Cloud Sync Modal Events
    const cloudModal = document.getElementById('cloudSyncModal');
    function openCloudModal() {
      updateCloudStatusUi();
      cloudModal.hidden = false;
      dockMenu.hidden = true;
      dockToggle.setAttribute('aria-expanded', 'false');
    }
    function closeCloudModal() {
      cloudModal.hidden = true;
    }

    document.getElementById('cloudSyncStatusBtn').addEventListener('click', openCloudModal);
    document.getElementById('openCloudModalBtn').addEventListener('click', openCloudModal);
    document.getElementById('closeCloudModalBtn').addEventListener('click', closeCloudModal);
    cloudModal.addEventListener('click', (e) => {
      if (e.target.id === 'cloudSyncModal') closeCloudModal();
    });

    document.getElementById('cloudSyncNowBtn').addEventListener('click', () => {
      syncWithCloud({ push: false, silent: false });
    });

    document.getElementById('copyGasCodeBtn').addEventListener('click', async () => {
      try {
        const res = await fetch('./Code.gs');
        if (!res.ok) throw new Error('讀取 Code.gs 失敗');
        const code = await res.text();
        await navigator.clipboard.writeText(code);
        showToast('已複製 Apps Script 程式碼（Code.gs）！請貼入試算表編輯器');
      } catch {
        showToast('請直接開啟資料夾內的 Code.gs 複製全部內容');
      }
    });

    document.getElementById('saveGasUrlBtn').addEventListener('click', async () => {
      const raw = document.getElementById('gasUrlInput').value.trim();
      if (!isValidGasUrl(raw)) {
        showToast('請貼入有效的 Google Apps Script /exec 網頁應用程式網址');
        return;
      }
      state.gasUrl = raw;
      saveState();
      updateCloudStatusUi();
      await syncWithCloud({ push: true, silent: false });
    });

    document.getElementById('disconnectGasBtn').addEventListener('click', () => {
      if (!confirm('確定要中斷 Google 試算表同步？（本機資料仍會保留）')) return;
      state.gasUrl = '';
      state.lastCloudSyncAt = 0;
      saveState();
      updateCloudStatusUi();
      showToast('已中斷雲端連線，改回純本機儲存');
    });

    async function copyTextRobustly(text) {
      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(text);
          return true;
        } catch {
          // 繼續嘗試備援複製方式
        }
      }
      try {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        ta.setSelectionRange(0, ta.value.length);
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        if (ok) return true;
      } catch {
        // 忽略失敗
      }
      return false;
    }

    document.getElementById('publicSiteUrlInput').addEventListener('input', (e) => {
      state.publicSiteUrl = e.target.value.trim();
      saveState();
      updateSharePreviewUi();
    });

    async function copyCloudShareUrl() {
      if (!state.gasUrl) {
        showToast('請先設定並儲存 Google 試算表網址，再複製分享連結');
        openCloudModal();
        return;
      }
      const shareUrl = buildCloudShareLink();
      if (!shareUrl) {
        showToast('網站對外網址格式不正確，請確認是否為 http:// 或 https:// 開頭');
        return;
      }
      updateSharePreviewUi();
      const copied = await copyTextRobustly(shareUrl);
      if (copied) {
        if (isLocalOnlyUrl(shareUrl)) {
          showToast('⚠️ 已複製本機網址（127.0.0.1）；請先部署並填入對外網址才能給旅伴開！');
        } else {
          showToast('已複製帶雲端同步設定的分享網址！直接貼給 LINE 旅伴即可');
        }
      } else {
        openCloudModal();
        const preview = document.getElementById('shareUrlPreview');
        if (preview) {
          preview.focus();
          preview.select();
        }
        showToast('請直接從下方預覽框複製分享網址（Ctrl+C）');
      }
      dockMenu.hidden = true;
      dockToggle.setAttribute('aria-expanded', 'false');
    }

    document.getElementById('copyShareLinkBtn').addEventListener('click', copyCloudShareUrl);
    document.getElementById('modalShareLinkBtn').addEventListener('click', copyCloudShareUrl);
    document.getElementById('copyPreviewUrlBtn').addEventListener('click', copyCloudShareUrl);

    // 15 秒背景自動輪詢與切換回分頁時即時同步
    setInterval(() => {
      if (state.gasUrl && !document.hidden && navigator.onLine !== false) {
        syncWithCloud({ push: false, silent: true });
      }
    }, 15000);

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.gasUrl) {
        syncWithCloud({ push: false, silent: true });
      }
    });

    window.addEventListener('resize', () => {
      updateStageMiniIllust(state.activeStage, false);
    });
  }

  function syncUiControls() {
    document.querySelectorAll('.companion-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.companion === state.activeCompanion);
    });
    document.querySelectorAll('.stage-tab').forEach((t) => {
      const active = t.dataset.stage === state.activeStage;
      t.classList.toggle('active', active);
      t.setAttribute('aria-selected', String(active));
    });
    document.querySelectorAll('.view-btn').forEach((b) => {
      b.classList.toggle('active', b.dataset.view === state.viewMode);
    });
    document.querySelectorAll('.filter-chip').forEach((c) => {
      c.classList.toggle('active', state.activeFilters.includes(c.dataset.filter));
    });
    syncProviderButtons();
    document.getElementById('sortSelect').value = state.sortBy;
    document.getElementById('currencyToggleBtn').innerHTML = `幣別：<strong>${state.currency} 為主</strong>`;
    document.getElementById('toggleLandmarksBtn').classList.toggle('active', state.showLandmarks);
  }

  // ==================== Boot ====================
  initCloudSyncFromUrl();
  renderAlerts();
  syncUiControls();
  updateCloudStatusUi();
  renderBudgetSummary();
  renderListings();
  renderRouteDetailPanel();
  initMap();
  bindEvents();
  if (state.gasUrl) {
    syncWithCloud({ push: false, silent: true });
  }
  requestAnimationFrame(() => updateStageMiniIllust(state.activeStage, false));
})();
