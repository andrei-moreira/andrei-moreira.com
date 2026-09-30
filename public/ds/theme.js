/* Padrão visual · tema e cores em tempo de execução. GERADO a partir de 00_Meta/Design/src/theme.js.
 *
 * Carregue no <head>, ANTES do CSS aparecer, para não piscar:
 *   <script src="/_hub/theme.js"></script>
 *
 * - Tema padrão: CLARO (decisão do usuário). Opções: light | dark | system.
 * - Ordem de leitura: ?ds-theme= na URL (o html-hub passa o tema dele) → escolha salva → claro.
 * - <div data-ds-theme-toggle></div> vira o seletor Claro / Escuro / Sistema.
 * - DS.color('ciano') → hex da cor da paleta no tema atual (para Chart.js, Plotly…).
 * - DS.palette() → as 8 cores na ordem validada. DS.onChange(fn) → redesenhe gráficos.
 */
(function () {
  var KEY = 'ds-theme', OPTS = ['light', 'dark', 'system'];
  var ORDER = ["petroleo", "mostarda", "vinho", "azul", "musgo", "violeta", "telha", "ciano"];
  var root = document.documentElement, listeners = [];
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function fromUrl() {
    try { var t = new URLSearchParams(location.search).get('ds-theme'); return OPTS.indexOf(t) >= 0 ? t : null; }
    catch (e) { return null; }
  }
  function saved() {
    try { var t = localStorage.getItem(KEY); return OPTS.indexOf(t) >= 0 ? t : null; } catch (e) { return null; }
  }
  function isDark() {
    var t = root.getAttribute('data-theme');
    return t === 'dark' || (t === 'system' && !!mq && mq.matches);
  }
  function emit() {
    for (var i = 0; i < listeners.length; i++) { try { listeners[i](isDark()); } catch (e) { /* ok */ } }
    syncToggles();
  }
  function apply(t) { root.setAttribute('data-theme', t); emit(); }
  function current() { return root.getAttribute('data-theme') || 'light'; }

  function syncToggles() {
    var bs = document.querySelectorAll('[data-ds-theme-toggle] button');
    for (var i = 0; i < bs.length; i++) bs[i].setAttribute('aria-pressed', String(bs[i].value === current()));
  }
  function buildToggles() {
    var labels = { light: 'Claro', dark: 'Escuro', system: 'Sistema' };
    var hosts = document.querySelectorAll('[data-ds-theme-toggle]:not([data-ds-ready])');
    for (var i = 0; i < hosts.length; i++) {
      var h = hosts[i];
      h.setAttribute('data-ds-ready', '');
      h.classList.add('ds-theme-toggle');
      h.setAttribute('role', 'group');
      h.setAttribute('aria-label', 'Tema');
      OPTS.forEach(function (o) {
        var b = document.createElement('button');
        b.type = 'button'; b.value = o; b.textContent = labels[o];
        b.addEventListener('click', function () { window.DS.setTheme(o); });
        h.appendChild(b);
      });
    }
    syncToggles();
  }

  apply(fromUrl() || saved() || 'light');
  if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (current() === 'system') emit(); });

  window.DS = {
    theme: current,
    isDark: isDark,
    setTheme: function (t) {
      if (OPTS.indexOf(t) < 0) return;
      try { localStorage.setItem(KEY, t); } catch (e) { /* navegação privada: vale só nesta visita */ }
      apply(t);
    },
    color: function (name) {
      return getComputedStyle(root).getPropertyValue('--ds-c-' + name).trim();
    },
    palette: function () { return ORDER.map(window.DS.color); },
    css: function (token) { return getComputedStyle(root).getPropertyValue('--ds-' + token).trim(); },
    onChange: function (fn) { listeners.push(fn); },
    mountToggles: buildToggles,
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', buildToggles);
  else buildToggles();
})();
