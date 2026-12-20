// Exécuté avant les styles pour éviter un éclair de thème clair.
(() => {
  const root = document.documentElement;
  let saved;
  try { saved = JSON.parse(localStorage.getItem('atlas-theme')); } catch {}
  const theme = ['light', 'dark'].includes(saved) ? saved :
    (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = theme === 'dark' ? '#111827' : '#f6f7fb';
  // Les erreurs de chargement ne remontent pas par propagation ordinaire.
  document.addEventListener('error', event => {
    const target = event.target;
    if (target.id === 'katexStyles') {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.css';
      document.head.append(link);
    }
    if (target.id === 'katexScript') {
      const script = document.createElement('script');
      script.src = 'https://cdn.jsdelivr.net/npm/katex@0.16.22/dist/katex.min.js';
      script.addEventListener('load', () => window.mathReady?.());
      document.head.append(script);
    }
  }, true);
  document.addEventListener('load', event => {
    if (event.target.id === 'katexScript') window.mathReady?.();
  }, true);
})();
