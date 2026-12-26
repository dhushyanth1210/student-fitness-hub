/**
 * ============================================================================
 * ORIGINAL JARVIS CYBERNETIC EMBED - PREMIUM REFINED CONTROLLER
 * Integrates user's live Lovable JARVIS: https://mindful-sidekick.lovable.app/
 * ============================================================================
 */
(function() {
  'use strict';

  const JARVIS_LIVE_URL = 'https://mindful-sidekick.lovable.app/';
  let isDockOpen = false;
  let isMaximized = false;
  let hasLoaded = false;
  let iframeElement = null;
  let loadTimeoutId = null;

  function initJarvisEmbed() {
    // Avoid double initialization
    if (document.getElementById('jarvis-embed-container')) return;

    // Build the DOM structure
    const container = document.createElement('div');
    container.id = 'jarvis-embed-container';
    container.innerHTML = `
      <!-- Minimalist Holographic Launcher -->
      <div class="jarvis-launcher-container" id="jarvis-launcher-wrap">
        <button class="jarvis-orb-button" id="jarvis-launcher-orb" aria-label="Open JARVIS AI Assistant" title="Open JARVIS">
          <div class="jarvis-orb-halo"></div>
          <div class="jarvis-orb-core">
            <div class="jarvis-ring-outer"></div>
            <div class="jarvis-ring-middle"></div>
            <div class="jarvis-core-nucleus"></div>
          </div>
        </button>
      </div>

      <!-- Holographic Tactical Dock Window -->
      <div class="jarvis-dock-panel" id="jarvis-dock-panel" role="dialog" aria-label="JARVIS AI Assistant" aria-hidden="true">
        <!-- Clean Window Header -->
        <div class="jarvis-dock-header">
          <div class="jarvis-header-left">
            <span class="jarvis-header-indicator" id="jarvis-header-indicator" title="Connected"></span>
            <span class="jarvis-header-title">JARVIS</span>
          </div>
          <div class="jarvis-dock-controls">
            <!-- Retry connection -->
            <button class="jarvis-dock-btn" id="jarvis-btn-retry" title="Reload JARVIS" aria-label="Reload JARVIS">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <polyline points="23 4 23 10 17 10"></polyline>
                <path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"></path>
              </svg>
            </button>
            <!-- Open in Dedicated Tab -->
            <button class="jarvis-dock-btn" id="jarvis-btn-external" title="Open in new tab" aria-label="Open in new tab">
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                <polyline points="15 3 21 3 21 9"></polyline>
                <line x1="10" y1="14" x2="21" y2="3"></line>
              </svg>
            </button>
            <!-- Maximize / Restore -->
            <button class="jarvis-dock-btn" id="jarvis-btn-maximize" title="Maximize window" aria-label="Maximize window">
              <svg id="jarvis-maximize-icon" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
              </svg>
            </button>
            <!-- Close Window -->
            <button class="jarvis-dock-btn close-btn" id="jarvis-btn-close" title="Close window" aria-label="Close window">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>
        </div>

        <!-- Live Iframe Viewport Wrapper -->
        <div class="jarvis-iframe-wrapper">
          <div class="jarvis-holo-loader" id="jarvis-holo-loader">
            <div class="jarvis-loader-spinner"></div>
            <div class="jarvis-loader-text" id="jarvis-loader-text">CONNECTING TO JARVIS...</div>
            <div class="jarvis-fallback-actions" id="jarvis-fallback-actions">
              <p class="jarvis-fallback-msg">Taking longer than usual?</p>
              <div class="jarvis-fallback-btns">
                <button type="button" class="jarvis-fb-btn retry-fb" id="jarvis-fb-retry">Retry Connection</button>
                <button type="button" class="jarvis-fb-btn tab-fb" id="jarvis-fb-tab">Open in New Tab ↗</button>
              </div>
            </div>
          </div>
          <!-- Genuine Live Lovable JARVIS Embed -->
          <iframe 
            class="jarvis-iframe" 
            id="jarvis-live-frame"
            title="JARVIS AI"
            allow="microphone; camera; clipboard-read; clipboard-write; autoplay; display-capture; picture-in-picture"
            loading="eager">
          </iframe>
        </div>
      </div>
    `;

    document.body.appendChild(container);

    // Bind Elements
    const launcherOrb = document.getElementById('jarvis-launcher-orb');
    const dockPanel = document.getElementById('jarvis-dock-panel');
    const btnClose = document.getElementById('jarvis-btn-close');
    const btnMaximize = document.getElementById('jarvis-btn-maximize');
    const btnExternal = document.getElementById('jarvis-btn-external');
    const btnRetry = document.getElementById('jarvis-btn-retry');
    const btnFbRetry = document.getElementById('jarvis-fb-retry');
    const btnFbTab = document.getElementById('jarvis-fb-tab');
    const holoLoader = document.getElementById('jarvis-holo-loader');
    const loaderText = document.getElementById('jarvis-loader-text');
    const fallbackActions = document.getElementById('jarvis-fallback-actions');
    iframeElement = document.getElementById('jarvis-live-frame');

    function hideLoader() {
      if (loadTimeoutId) {
        clearTimeout(loadTimeoutId);
        loadTimeoutId = null;
      }
      holoLoader.classList.add('loaded');
      holoLoader.classList.remove('has-fallback');
    }

    function showLoader(msg, showFallbackImmediately) {
      if (loaderText) loaderText.textContent = msg || 'CONNECTING TO JARVIS...';
      holoLoader.classList.remove('loaded');
      if (showFallbackImmediately) {
        holoLoader.classList.add('has-fallback');
        if (fallbackActions) fallbackActions.style.display = 'flex';
      } else {
        holoLoader.classList.remove('has-fallback');
        if (fallbackActions) fallbackActions.style.display = 'none';
      }

      if (loadTimeoutId) clearTimeout(loadTimeoutId);

      // Show fallback option after 3.5 seconds if network/CORS/frame-ancestors blocks or slows load
      if (!showFallbackImmediately) {
        loadTimeoutId = setTimeout(() => {
          if (!holoLoader.classList.contains('loaded')) {
            holoLoader.classList.add('has-fallback');
            if (fallbackActions) fallbackActions.style.display = 'flex';
            if (loaderText) loaderText.textContent = 'CONNECTING TO CLOUD CORE...';
          }
        }, 3500);
      }
    }

    function loadJarvisIframe(force) {
      if (!iframeElement) return;
      const rawSrc = iframeElement.getAttribute('src');
      if (force || !rawSrc || rawSrc === 'about:blank') {
        hasLoaded = false;
        if (typeof navigator !== 'undefined' && navigator.onLine === false) {
          showLoader('OFFLINE — INTERNET REQUIRED FOR JARVIS', true);
          return;
        }
        showLoader('ESTABLISHING SECURE UPLINK...', false);
        iframeElement.setAttribute('src', JARVIS_LIVE_URL);
      }
    }

    // Event Handlers
    function toggleDock() {
      isDockOpen = !isDockOpen;
      if (isDockOpen) {
        dockPanel.classList.add('open');
        dockPanel.setAttribute('aria-hidden', 'false');
        loadJarvisIframe(false);
      } else {
        dockPanel.classList.remove('open');
        dockPanel.setAttribute('aria-hidden', 'true');
      }
    }

    function toggleMaximize() {
      isMaximized = !isMaximized;
      dockPanel.classList.toggle('maximized', isMaximized);
      const maxIcon = document.getElementById('jarvis-maximize-icon');
      if (maxIcon) {
        if (isMaximized) {
          maxIcon.innerHTML = `
            <path d="M4 14h6m0 0v6m0-6L3 21m17-7h-6m0 0v6m0-6l7 7M10 4v6m0 0H4m6 0L3 3m14 7h6m-6 0V4m0 6l7-7"></path>
          `;
        } else {
          maxIcon.innerHTML = `
            <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"></path>
          `;
        }
      }
    }

    function openDirect() {
      window.open(JARVIS_LIVE_URL, '_blank', 'noopener,noreferrer');
    }

    function retryConnection() {
      if (iframeElement) {
        hasLoaded = false;
        iframeElement.setAttribute('src', 'about:blank');
        setTimeout(() => {
          loadJarvisIframe(true);
        }, 150);
      }
    }

    // Attach Listeners
    if (launcherOrb) launcherOrb.addEventListener('click', toggleDock);
    if (btnClose) btnClose.addEventListener('click', toggleDock);
    if (btnMaximize) btnMaximize.addEventListener('click', toggleMaximize);
    if (btnExternal) btnExternal.addEventListener('click', openDirect);
    if (btnRetry) btnRetry.addEventListener('click', retryConnection);
    if (btnFbRetry) btnFbRetry.addEventListener('click', retryConnection);
    if (btnFbTab) btnFbTab.addEventListener('click', openDirect);

    // Hide loader once iframe loads
    if (iframeElement) {
      iframeElement.addEventListener('load', function() {
        const rawSrc = iframeElement.getAttribute('src') || '';
        if (rawSrc.includes('lovable.app')) {
          hasLoaded = true;
          setTimeout(hideLoader, 350);
        }
      });
      iframeElement.addEventListener('error', function() {
        showLoader('UPLINK ERROR — RETRY OR OPEN IN NEW TAB', true);
      });
    }

    // Escape key closes window
    document.addEventListener('keydown', function(e) {
      if (e.key === 'Escape' && isDockOpen) {
        toggleDock();
      }
    });

    console.log('[JARVIS] Refined cybernetic embed initialized.');
  }

  // Run on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initJarvisEmbed);
  } else {
    initJarvisEmbed();
  }
})();
