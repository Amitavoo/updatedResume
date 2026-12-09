(() => {
  'use strict';

  const button = document.getElementById('launch-fish-swarm');
  if (!button) return;
  const rebuildUrl = new URL('fish-rebuild.js', document.currentScript.src).href;

  let loading = false;
  button.addEventListener('click', () => {
    if (window.__swarmRebuild) {
      window.__swarmRebuild.toggle();
      return;
    }
    if (loading) return;

    loading = true;
    button.disabled = true;
    button.textContent = 'PREPARING FISH SWARM…';
    const script = document.createElement('script');
    script.src = rebuildUrl;
    script.onload = () => {
      loading = false;
      button.disabled = false;
      button.textContent = 'RUN FISH SWARM ↗';
    };
    script.onerror = () => {
      loading = false;
      button.disabled = false;
      button.textContent = 'SWARM FAILED — RETRY';
      button.setAttribute('aria-label', 'Fish swarm failed to load; retry');
    };
    document.head.append(script);
  });
})();
