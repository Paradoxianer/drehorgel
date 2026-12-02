{{flutter_js}}
{{flutter_build_config}}

// Startbild (#splash in index.html): Statuszeile je Ladeschritt,
// Ausblenden beim ersten Frame der App.
(function () {
  const splash = document.getElementById('splash');
  const status = document.getElementById('splash-status');
  const setStatus = (text) => { if (status) status.textContent = text; };
  window.addEventListener('flutter-first-frame', () => {
    if (!splash) return;
    splash.classList.add('weg');
    setTimeout(() => splash.remove(), 600);
  }, { once: true });

  // Fallback-Schriften nie von fonts.gstatic.com (Google) nachladen
  // (Datenschutz, siehe docs/HEILSARMEE-WEB.md). Roboto liegt im Build selbst.
  _flutter.loader.load({
    config: { fontFallbackBaseUrl: "assets/fonts/fallback/" },
    onEntrypointLoaded: async function (engineInitializer) {
      setStatus('Die Pfeifen werden gestimmt …');
      const appRunner = await engineInitializer.initializeEngine();
      setStatus('Gleich geht’s los …');
      await appRunner.runApp();
    },
  });
})();
