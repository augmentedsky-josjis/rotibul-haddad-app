(function () {
  'use strict';

  const PDF_PATH = './assets/pdf/ratibul-haddad.pdf';
  const WORKER_PATH = './lib/pdfjs/pdf.worker.min.js';
  const STORAGE_KEY = 'ratibul_haddad_reader_state_v1';

  const MIN_ZOOM = 0.75;
  const MAX_ZOOM = 3.0;
  const ZOOM_STEP = 0.25;

  const state = {
    pdfDoc: null,
    totalPages: 0,
    currentPage: 1,
    zoomMultiplier: 1.0,
    isRendering: false,
    renderQueued: false,
    pageElements: [],
    lastTapTime: 0,
    pinchStartDist: 0,
    pinchStartZoom: 1.0,
    isPinching: false,
    touchMoved: false
  };

  const viewerContainer = document.getElementById('viewer-container');
  const zoomStage = document.getElementById('zoom-stage');
  const pdfPagesEl = document.getElementById('pdf-pages');
  const loadingState = document.getElementById('loading-state');
  const errorState = document.getElementById('error-state');

  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const pageSelect = document.getElementById('page-select');
  const pageTotalEl = document.getElementById('page-total');

  const btnZoomOut = document.getElementById('btn-zoom-out');
  const btnZoomReset = document.getElementById('btn-zoom-reset');
  const btnZoomIn = document.getElementById('btn-zoom-in');

  if (window.pdfjsLib) {
    window.pdfjsLib.GlobalWorkerOptions.workerSrc = WORKER_PATH;
  }

  function loadSavedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw);
    } catch (_) {
      return null;
    }
  }

  function saveState() {
    try {
      const maxScroll = Math.max(1, viewerContainer.scrollHeight - viewerContainer.clientHeight);
      const scrollRatio = Math.min(1, Math.max(0, viewerContainer.scrollTop / maxScroll));
      const payload = {
        page: state.currentPage,
        scrollRatio: scrollRatio,
        zoomMultiplier: state.zoomMultiplier
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function clampZoom(val) {
    return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number(val.toFixed(2))));
  }

  function updateUIControls() {
    pageSelect.value = String(state.currentPage);
    btnPrev.disabled = state.currentPage <= 1;
    btnNext.disabled = state.currentPage >= state.totalPages;

    const pct = Math.round(state.zoomMultiplier * 100);
    btnZoomReset.textContent = pct + '%';
    btnZoomOut.disabled = state.zoomMultiplier <= MIN_ZOOM;
    btnZoomIn.disabled = state.zoomMultiplier >= MAX_ZOOM;
  }

  function populatePageSelector(total) {
    pageSelect.innerHTML = '';
    for (let i = 1; i <= total; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      opt.textContent = String(i);
      pageSelect.appendChild(opt);
    }
    pageTotalEl.textContent = '/ ' + total;
  }

  function computeBaseScale(page) {
    const unscaledViewport = page.getViewport({ scale: 1 });
    const horizontalPadding = 24;
    const maxReadableWidth = Math.min(viewerContainer.clientWidth - horizontalPadding, 920);
    return Math.max(0.4, maxReadableWidth / unscaledViewport.width);
  }

  async function renderAllPages(preserveScrollRatio) {
    if (!state.pdfDoc) return;

    if (state.isRendering) {
      state.renderQueued = true;
      return;
    }
    state.isRendering = true;

    const prevMaxScroll = Math.max(1, viewerContainer.scrollHeight - viewerContainer.clientHeight);
    const savedRatio =
      typeof preserveScrollRatio === 'number'
        ? preserveScrollRatio
        : viewerContainer.scrollTop / prevMaxScroll;

    if (state.pageElements.length === 0) {
      pdfPagesEl.innerHTML = '';
      for (let pageNum = 1; pageNum <= state.totalPages; pageNum++) {
        const wrapper = document.createElement('div');
        wrapper.className = 'pdf-page-wrapper';
        wrapper.dataset.pageNumber = String(pageNum);

        const canvas = document.createElement('canvas');
        const badge = document.createElement('span');
        badge.className = 'page-badge';
        badge.textContent = pageNum + ' / ' + state.totalPages;

        wrapper.appendChild(canvas);
        wrapper.appendChild(badge);
        pdfPagesEl.appendChild(wrapper);

        state.pageElements.push({ pageNum, wrapper, canvas });
      }
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 3);

    for (const item of state.pageElements) {
      const page = await state.pdfDoc.getPage(item.pageNum);
      const baseScale = computeBaseScale(page);
      const finalScale = baseScale * state.zoomMultiplier;

      const cssViewport = page.getViewport({ scale: finalScale });
      const renderViewport = page.getViewport({ scale: finalScale * dpr });

      const canvas = item.canvas;
      const ctx = canvas.getContext('2d', { alpha: false });

      canvas.width = Math.floor(renderViewport.width);
      canvas.height = Math.floor(renderViewport.height);
      canvas.style.width = Math.floor(cssViewport.width) + 'px';
      canvas.style.height = Math.floor(cssViewport.height) + 'px';

      item.wrapper.style.width = Math.floor(cssViewport.width) + 'px';
      item.wrapper.style.height = Math.floor(cssViewport.height) + 'px';

      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      await page.render({
        canvasContext: ctx,
        viewport: renderViewport
      }).promise;
    }

    zoomStage.style.transform = 'none';
    loadingState.classList.add('hidden');

    if (!Number.isNaN(savedRatio) && savedRatio > 0) {
      const newMaxScroll = Math.max(0, viewerContainer.scrollHeight - viewerContainer.clientHeight);
      viewerContainer.scrollTop = savedRatio * newMaxScroll;
    }

    detectCurrentVisiblePage();
    updateUIControls();
    saveState();

    state.isRendering = false;
    if (state.renderQueued) {
      state.renderQueued = false;
      renderAllPages();
    }
  }

  function detectCurrentVisiblePage() {
    if (state.pageElements.length === 0) return;

    const containerRect = viewerContainer.getBoundingClientRect();
    const midY = containerRect.top + containerRect.height * 0.42;

    let closestPage = state.currentPage;
    let minDistance = Infinity;

    for (const item of state.pageElements) {
      const rect = item.wrapper.getBoundingClientRect();
      const pageMidY = rect.top + rect.height / 2;
      const dist = Math.abs(pageMidY - midY);
      if (dist < minDistance) {
        minDistance = dist;
        closestPage = item.pageNum;
      }
    }

    if (closestPage !== state.currentPage) {
      state.currentPage = closestPage;
      updateUIControls();
    }
  }

  function scrollToPage(pageNum) {
    const target = state.pageElements.find((p) => p.pageNum === pageNum);
    if (!target) return;

    state.currentPage = pageNum;
    updateUIControls();

    const topBarOffset = document.body.classList.contains('ui-hidden') ? 10 : 58;
    const targetTop = target.wrapper.offsetTop - topBarOffset;

    viewerContainer.scrollTo({
      top: Math.max(0, targetTop),
      behavior: 'smooth'
    });
    saveState();
  }

  async function setZoom(newZoom) {
    const clamped = clampZoom(newZoom);
    if (clamped === state.zoomMultiplier) return;
    state.zoomMultiplier = clamped;
    updateUIControls();
    await renderAllPages();
  }

  btnPrev.addEventListener('click', () => {
    if (state.currentPage > 1) scrollToPage(state.currentPage - 1);
  });

  btnNext.addEventListener('click', () => {
    if (state.currentPage < state.totalPages) scrollToPage(state.currentPage + 1);
  });

  pageSelect.addEventListener('change', (e) => {
    const selected = parseInt(e.target.value, 10);
    if (selected >= 1 && selected <= state.totalPages) {
      scrollToPage(selected);
    }
  });

  btnZoomIn.addEventListener('click', () => setZoom(state.zoomMultiplier + ZOOM_STEP));
  btnZoomOut.addEventListener('click', () => setZoom(state.zoomMultiplier - ZOOM_STEP));
  btnZoomReset.addEventListener('click', () => setZoom(1.0));

  let scrollTimer = null;
  viewerContainer.addEventListener(
    'scroll',
    () => {
      detectCurrentVisiblePage();
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(saveState, 180);
    },
    { passive: true }
  );

  function getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  viewerContainer.addEventListener(
    'touchstart',
    (e) => {
      state.touchMoved = false;
      if (e.touches.length === 2) {
        state.isPinching = true;
        state.pinchStartDist = getTouchDistance(e.touches);
        state.pinchStartZoom = state.zoomMultiplier;
      }
    },
    { passive: true }
  );

  viewerContainer.addEventListener(
    'touchmove',
    (e) => {
      state.touchMoved = true;
      if (state.isPinching && e.touches.length === 2 && state.pinchStartDist > 0) {
        const currentDist = getTouchDistance(e.touches);
        const ratio = currentDist / state.pinchStartDist;
        const previewZoom = clampZoom(state.pinchStartZoom * ratio);
        const relativeScale = previewZoom / state.zoomMultiplier;
        zoomStage.style.transform = `scale(${relativeScale})`;
      }
    },
    { passive: true }
  );

  viewerContainer.addEventListener('touchend', async (e) => {
    if (state.isPinching && e.touches.length < 2) {
      state.isPinching = false;
      const transformStr = zoomStage.style.transform;
      const match = transformStr.match(/scale\(([^)]+)\)/);
      if (match) {
        const relScale = parseFloat(match[1]);
        const targetZoom = clampZoom(state.zoomMultiplier * relScale);
        if (Math.abs(targetZoom - state.zoomMultiplier) >= 0.04) {
          await setZoom(targetZoom);
        } else {
          zoomStage.style.transform = 'none';
        }
      }
      return;
    }

    if (!state.touchMoved && e.changedTouches.length === 1) {
      const now = Date.now();
      const delta = now - state.lastTapTime;
      state.lastTapTime = now;

      if (delta > 0 && delta < 280) {
        const nextZoom = state.zoomMultiplier > 1.15 ? 1.0 : 1.65;
        await setZoom(nextZoom);
      } else {
        setTimeout(() => {
          if (Date.now() - state.lastTapTime >= 270) {
            document.body.classList.toggle('ui-hidden');
          }
        }, 280);
      }
    }
  });

  let resizeTimer = null;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      renderAllPages();
    }, 200);
  });

  async function requestScreenWakeLock() {
    try {
      if ('wakeLock' in navigator) {
        await navigator.wakeLock.request('screen');
      }
    } catch (_) {}
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      requestScreenWakeLock();
    }
  });

  async function init() {
    try {
      if (!window.pdfjsLib) {
        throw new Error('PDF.js lokal belum termuat.');
      }

      const saved = loadSavedState();
      if (saved && typeof saved.zoomMultiplier === 'number') {
        state.zoomMultiplier = clampZoom(saved.zoomMultiplier);
      }

      const loadingTask = window.pdfjsLib.getDocument({
        url: PDF_PATH,
        disableRange: true,
        disableStream: true
      });

      state.pdfDoc = await loadingTask.promise;
      state.totalPages = state.pdfDoc.numPages;

      populatePageSelector(state.totalPages);

      const initialRatio = saved && typeof saved.scrollRatio === 'number' ? saved.scrollRatio : 0;
      await renderAllPages(initialRatio);

      if (saved && saved.page >= 1 && saved.page <= state.totalPages && initialRatio === 0) {
        scrollToPage(saved.page);
      }

      requestScreenWakeLock();
    } catch (err) {
      console.error('Gagal memuat Ratibul Haddad PDF:', err);
      loadingState.classList.add('hidden');
      errorState.classList.remove('hidden');
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
