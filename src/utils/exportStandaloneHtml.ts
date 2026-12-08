import { CLOUD_MODULES } from '../data/modules';
import { APPS_SCRIPT_WEB_APP_URL } from '../services/sheetsSync';

export function buildStandaloneHtmlString(): string {
  const modulesJson = JSON.stringify(CLOUD_MODULES).replace(/<\//g, '<\\/');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>CloudQuest — OJT Arena</title>
  <meta name="description" content="NSQF Level 6 (SSC/Q8302) 17-module interactive Cloud Engineering OJT assessment hub and quiz arena." />
  <script src="https://cdn.tailwindcss.com?plugins=forms"></script>
  <script>
    tailwind.config = {
      theme: {
        extend: {
          colors: {
            'midnight-navy': '#070B19',
            'deep-purple': '#2D1B69',
            'on-deep-purple': '#E7DEFF',
            'glowing-cyan': '#00E5FF',
            'on-glowing-cyan': '#001F24',
            'cyan-tint': '#00363D',
            'on-cyan-tint': '#9CF0FF',
            'purple-tint': '#1E055A',
            'surface': '#0F1426',
            'surface-container': '#171B2A',
            'surface-container-high': '#22273B',
            'on-surface': '#F6FDFF',
            'on-surface-variant': '#BAC9CC',
            'outline': '#526164',
            'outline-variant': '#253335',
            'success': '#4EDEA3',
            'on-success': '#002113',
            'success-container': '#003824',
            'on-success-container': '#6FFBBE',
            'warning': '#FFB95F',
            'on-warning': '#2A1700',
            'warning-container': '#472A00',
            'on-warning-container': '#FFDDB8',
            'error': '#FFB4AB',
            'on-error': '#410002',
            'error-container': '#690005',
            'on-error-container': '#FFDAD6'
          },
          fontFamily: {
            display: ['"Space Grotesk"', 'sans-serif'],
            headline: ['"Space Grotesk"', 'sans-serif'],
            body: ['"Ubuntu"', 'sans-serif'],
            mono: ['"Space Mono"', 'monospace']
          }
        }
      }
    };
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@600;700&family=Space+Mono:wght@400;700&family=Ubuntu:wght@400;500;700&display=swap" rel="stylesheet" />
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" rel="stylesheet" />
  <style>
    .material-symbols-outlined {
      display: inline-block;
      width: 1em;
      height: 1em;
      line-height: 1 !important;
      overflow: hidden;
      white-space: nowrap;
      vertical-align: middle;
      font-variation-settings: 'FILL' 0, 'wght' 500, 'GRAD' 0, 'opsz' 24;
    }
  </style>
</head>
<body class="min-h-screen bg-midnight-navy text-on-surface font-body antialiased selection:bg-glowing-cyan/30 selection:text-on-surface">
  <div id="app"></div>

  <script>
    const APPS_SCRIPT_URL = ${JSON.stringify(APPS_SCRIPT_WEB_APP_URL)};
    const MODULES = ${modulesJson};
    const STORAGE_NAME_KEY = 'cloudquest_student_name';
    const STORAGE_ATTEMPTS_KEY = 'cloudquest_module_attempts_v1';
    const LETTERS = ['A', 'B', 'C', 'D'];

    const state = {
      studentName: localStorage.getItem(STORAGE_NAME_KEY) || '',
      attempts: (() => {
        try { return JSON.parse(localStorage.getItem(STORAGE_ATTEMPTS_KEY) || '{}') || {}; }
        catch { return {}; }
      })(),
      filter: 'all',
      search: '',
      nameGateError: '',
      quizAnswers: {},
      quizError: ''
    };

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_NAME_KEY, state.studentName);
        localStorage.setItem(STORAGE_ATTEMPTS_KEY, JSON.stringify(state.attempts));
      } catch {}
    }

    function getRank(pct) {
      if (pct >= 90) return { label: 'Cloud Architect', tone: 'success', desc: 'Mastery achieved across architectural design, governance, and production readiness.', icon: 'workspace_premium', color: '#4EDEA3' };
      if (pct >= 70) return { label: 'Cloud Engineer', tone: 'cyan', desc: 'Solid command of core cloud engineering standards and operational practices.', icon: 'engineering', color: '#00E5FF' };
      return { label: 'Keep Training', tone: 'warning', desc: 'Review missed items below and retake this module to strengthen domain mastery.', icon: 'school', color: '#FFB95F' };
    }

    function getVisualSvg(id, small) {
      const cls = small ? 'w-16 h-16' : 'w-28 h-28 sm:w-32 sm:h-32';
      let svg = '';
      if (id === 'gcp') {
        svg = '<svg viewBox="0 0 128 104" class="w-full h-full" role="img" aria-label="Visual identification diagram" xmlns="http://www.w3.org/2000/svg"><path d="M78.5 34.5C73.2 21.8 60.5 14 46.2 15.8C32.4 17.5 21.8 28.4 20.3 42.1L35.4 45.2C36.6 37.3 43.3 31.2 51.5 31.2C58.6 31.2 64.7 35.7 67 42.1L78.5 34.5Z" fill="#EA4335"/><path d="M78.5 34.5L67 42.1C68.3 42 69.6 41.9 71 41.9C81.8 41.9 90.5 50.4 90.5 61C90.5 71.5 81.8 80 71 80H62V95H71.8C90.1 95 105 80.1 105 61.8C105 46.2 93.7 33.4 78.5 34.5Z" fill="#FBBC05"/><path d="M40 80H62V95H40C29.4 95 20.6 88.8 16.5 79.8L30.2 72.9C32.3 77.2 35.9 80 40 80Z" fill="#34A853"/><path d="M20.3 42.1C11.3 46.2 5 55.3 5 66C5 71.1 6.5 75.9 9.1 79.9C11.2 83.2 13.7 85.9 16.5 88L30.2 72.9C24.5 70.7 20.5 65.2 20.5 58.8C20.5 50.6 27.1 44.1 35.4 45.2L20.3 42.1Z" fill="#4285F4"/><path d="M40 80H71C81.8 80 90.5 71.5 90.5 61C90.5 50.4 81.8 41.9 71 41.9C69.5 41.9 68.1 42.1 66.7 42.4C64.2 35.8 57.9 31.2 50.5 31.2C41.4 31.2 33.9 38.4 33.4 47.4C26 48.2 20.2 54.4 20.2 62C20.2 71.9 28.9 80 40 80Z" fill="#0F1426"/></svg>';
      } else if (id === 'git') {
        svg = '<svg viewBox="0 0 120 120" class="w-full h-full" role="img" aria-label="Visual identification diagram" xmlns="http://www.w3.org/2000/svg"><rect x="21" y="21" width="78" height="78" rx="14" transform="rotate(45 60 60)" fill="#F05032"/><path d="M44 26L56 38V82M56 50L75 69" stroke="#FFFFFF" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><circle cx="56" cy="40" r="8.5" fill="#F05032" stroke="#FFFFFF" stroke-width="5.5"/><circle cx="56" cy="80" r="8.5" fill="#F05032" stroke="#FFFFFF" stroke-width="5.5"/><circle cx="77" cy="70" r="8.5" fill="#F05032" stroke="#FFFFFF" stroke-width="5.5"/></svg>';
      } else if (id === 'lambda') {
        svg = '<svg viewBox="0 0 120 120" class="w-full h-full" role="img" aria-label="Visual identification diagram" xmlns="http://www.w3.org/2000/svg"><rect x="12" y="12" width="96" height="96" rx="20" fill="#FF9900" fill-opacity="0.16" stroke="#FF9900" stroke-width="3.5"/><circle cx="28" cy="27" r="3" fill="#FF9900" fill-opacity="0.65"/><circle cx="38" cy="27" r="3" fill="#FF9900" fill-opacity="0.45"/><circle cx="48" cy="27" r="3" fill="#FF9900" fill-opacity="0.3"/><path d="M40 38H52.5L78.5 89H89V95H71.5L58.2 68.5L44.5 95H32.5L52.8 57.6L46.5 45H40V38Z" fill="#FF9900"/></svg>';
      } else if (id === 'docker') {
        svg = '<svg viewBox="0 0 140 108" class="w-full h-full" role="img" aria-label="Visual identification diagram" xmlns="http://www.w3.org/2000/svg"><g fill="#2496ED"><rect x="61" y="16" width="13" height="11" rx="1.5"/><rect x="29" y="30" width="13" height="11" rx="1.5"/><rect x="45" y="30" width="13" height="11" rx="1.5"/><rect x="61" y="30" width="13" height="11" rx="1.5"/><rect x="13" y="44" width="13" height="11" rx="1.5"/><rect x="29" y="44" width="13" height="11" rx="1.5"/><rect x="45" y="44" width="13" height="11" rx="1.5"/><rect x="61" y="44" width="13" height="11" rx="1.5"/><rect x="77" y="44" width="13" height="11" rx="1.5"/></g><path d="M126 52.5C122.4 49.9 116.5 48.8 111.5 49.6C110.5 43.2 106.4 38.4 102 35.8L99.5 34.4L97.9 36.8C95.3 40.9 94.6 46.8 96.4 52.3C94.3 53.7 90.8 55.1 86.4 55.1H9.5C8.5 64.5 11.1 74.5 17.5 81.9C24.7 90.2 36.1 94.5 51.2 94.5C77.5 94.5 97.6 82.8 107.8 62.6C112.9 62.9 121.4 62.5 126.9 56.4L128 55.1L126 52.5Z" fill="#2496ED"/><circle cx="32" cy="72" r="3.4" fill="#0F1426"/></svg>';
      } else if (id === 'kubernetes') {
        svg = '<svg viewBox="0 0 120 120" class="w-full h-full" role="img" aria-label="Visual identification diagram" xmlns="http://www.w3.org/2000/svg"><path d="M60 8L100.7 27.6L110.8 71.6L82.6 106.9H37.4L9.2 71.6L19.3 27.6L60 8Z" fill="#326CE5" stroke="#326CE5" stroke-width="6" stroke-linejoin="round"/><circle cx="60" cy="61" r="24" fill="none" stroke="#FFFFFF" stroke-width="5"/><circle cx="60" cy="61" r="8" fill="#FFFFFF"/><g stroke="#FFFFFF" stroke-width="5.2" stroke-linecap="round"><line x1="60" y1="61" x2="60" y2="25"/><line x1="60" y1="61" x2="88.1" y2="38.6"/><line x1="60" y1="61" x2="95.1" y2="69"/><line x1="60" y1="61" x2="75.6" y2="93.4"/><line x1="60" y1="61" x2="44.4" y2="93.4"/><line x1="60" y1="61" x2="24.9" y2="69"/><line x1="60" y1="61" x2="31.9" y2="38.6"/></g><circle cx="60" cy="61" r="3" fill="#326CE5"/></svg>';
      }
      return '<div class="my-3 rounded-lg bg-surface/90 border border-outline-variant p-5 flex items-center justify-center"><div class="' + cls + ' flex items-center justify-center">' + svg + '</div></div>';
    }

    function getQuoteHtml(quote) {
      return '<figure class="my-3 rounded-lg bg-purple-tint/50 border border-deep-purple p-4 sm:p-5 flex flex-col gap-2"><div class="flex items-center gap-2 text-glowing-cyan text-xs font-mono"><span class="material-symbols-outlined text-base">format_quote</span><span>Industry Quote</span></div><blockquote class="font-headline text-base sm:text-lg text-on-surface leading-relaxed">“' + escapeHtml(quote) + '”</blockquote></figure>';
    }

    function parseRoute() {
      const h = (window.location.hash || '#/home').replace(/^#\\/?/, '');
      const m = h.match(/^module\\/(\\d+)$/);
      if (m && +m[1] >= 1 && +m[1] <= 17) return { page: 'module', id: +m[1] };
      const r = h.match(/^result\\/(\\d+)$/);
      if (r && +r[1] >= 1 && +r[1] <= 17) return { page: 'result', id: +r[1] };
      return { page: 'home' };
    }

    function navigate(hash) {
      if (window.location.hash === hash) {
        render();
      } else {
        window.location.hash = hash;
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function sendToSheets(payload, modId) {
      const body = JSON.stringify(payload);
      try {
        const res = await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'cors',
          credentials: 'omit',
          redirect: 'follow',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body
        });
        if (res.ok) {
          if (state.attempts[modId]) {
            state.attempts[modId].syncStatus = 'recorded';
            saveState();
            render();
          }
          return;
        }
      } catch {}

      try {
        await fetch(APPS_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          credentials: 'omit',
          redirect: 'follow',
          keepalive: true,
          headers: { 'Content-Type': 'text/plain' },
          body
        });
        if (state.attempts[modId]) {
          state.attempts[modId].syncStatus = 'recorded';
          saveState();
          render();
        }
      } catch {
        if (state.attempts[modId]) {
          state.attempts[modId].syncStatus = 'error';
          saveState();
          render();
        }
      }
    }

    function renderTopBar(route) {
      const completed = Object.keys(state.attempts).length;
      return \`
        <header class="sticky top-0 z-30 bg-surface/90 backdrop-blur-lg border-b border-outline-variant">
          <div class="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4">
            <a href="#/home" class="flex items-center gap-2.5 whitespace-nowrap shrink-0">
              <span class="w-8 h-8 rounded-md bg-deep-purple border border-glowing-cyan/40 flex items-center justify-center text-glowing-cyan">
                <span class="material-symbols-outlined text-base">cloud_done</span>
              </span>
              <span class="font-headline text-base sm:text-lg font-bold text-on-surface">CloudQuest</span>
            </a>
            <div class="flex items-center gap-3 shrink-0">
              \${state.studentName.trim() ? '<span class="hidden sm:inline text-xs text-on-surface-variant truncate max-w-[140px]">' + escapeHtml(state.studentName.trim()) + '</span>' : ''}
              <span class="font-mono text-xs sm:text-sm tabular-nums text-on-cyan-tint">\${completed}/17</span>
              \${route.page !== 'home' ? '<a href="#/home" class="px-3.5 py-2 rounded-md bg-surface-container-high hover:bg-deep-purple text-on-surface text-xs sm:text-sm font-medium">All Modules</a>' : ''}
            </div>
          </div>
        </header>\`;
    }

    function renderHome() {
      const completedList = Object.values(state.attempts);
      const completedCount = completedList.length;
      const pct = Math.round((completedCount / MODULES.length) * 100);
      const avg = completedCount ? Math.round(completedList.reduce((a, b) => a + b.percentage, 0) / completedCount) : null;
      const nextUp = MODULES.find(m => !state.attempts[m.id]);
      const q = state.search.trim().toLowerCase();
      const filtered = MODULES.filter(m => {
        const done = !!state.attempts[m.id];
        if (state.filter === 'completed' && !done) return false;
        if (state.filter === 'pending' && done) return false;
        if (!q) return true;
        return m.title.toLowerCase().includes(q) || m.code.toLowerCase().includes(q) || m.nosCode.toLowerCase().includes(q);
      });

      const cards = filtered.map(m => {
        const att = state.attempts[m.id];
        const isNext = !att && nextUp && nextUp.id === m.id;
        const rank = att ? getRank(att.percentage) : null;
        return \`
          <article class="rounded-lg bg-surface-container/85 border \${isNext ? 'border-glowing-cyan/60' : att ? 'border-success/35' : 'border-outline-variant'} p-5 flex flex-col justify-between gap-4">
            <div class="flex flex-col gap-3">
              <div class="flex items-center justify-between gap-2 text-xs">
                <span class="font-mono font-bold text-on-deep-purple">\${m.code}</span>
                \${att
                  ? '<span class="inline-flex items-center gap-1 font-medium text-success"><span class="material-symbols-outlined text-sm">check_circle</span><span class="font-mono">' + att.percentage + '%</span> · Completed</span>'
                  : isNext
                  ? '<span class="inline-flex items-center gap-1 font-medium text-glowing-cyan"><span class="material-symbols-outlined text-sm">play_circle</span>Next Up</span>'
                  : '<span class="inline-flex items-center gap-1 text-on-surface-variant"><span class="material-symbols-outlined text-sm">schedule</span>Pending</span>'}
              </div>
              <h2 class="font-headline text-base sm:text-lg font-semibold text-on-surface leading-snug">\${escapeHtml(m.title)}</h2>
              <div class="flex flex-wrap items-center gap-x-2 font-mono text-xs text-on-surface-variant">
                <span>\${escapeHtml(m.nosCode)}</span><span>·</span><span>10 MCQs</span>
                \${rank ? '<span>·</span><span class="' + (rank.tone === 'success' ? 'text-success' : rank.tone === 'cyan' ? 'text-glowing-cyan' : 'text-warning') + '">' + rank.label + '</span>' : ''}
              </div>
            </div>
            <div class="pt-3 border-t border-outline-variant/60 flex items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                \${att ? '<a href="#/result/' + m.id + '" class="px-2.5 py-2 rounded-md text-xs text-on-cyan-tint hover:bg-cyan-tint/60">Review</a>' : '<span class="font-mono text-xs text-on-surface-variant">#/module/' + m.id + '</span>'}
              </div>
              <button data-launch="\${m.id}" class="px-3.5 py-2 rounded-md bg-glowing-cyan text-on-glowing-cyan text-xs sm:text-sm font-medium hover:brightness-110 \${isNext ? 'shadow-[0_0_16px_rgba(0,229,255,0.28)]' : ''}">
                \${att ? 'Retake' : 'Launch Module'}
              </button>
            </div>
          </article>\`;
      }).join('');

      return \`
        <main class="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-6 sm:gap-8">
          <section class="rounded-xl bg-surface-container/85 border border-outline-variant p-5 sm:p-8 flex flex-col gap-6">
            <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
              <div class="lg:col-span-7 flex flex-col gap-2.5">
                <p class="font-mono text-xs sm:text-sm text-glowing-cyan">NSQF Level 6 · SSC/Q8302 · 17 Modules · 170 Questions</p>
                <h1 class="font-headline text-3xl sm:text-4xl font-bold text-on-surface">CloudQuest OJT Assessment</h1>
                <p class="text-sm sm:text-base text-on-surface-variant">Complete all 17 Cloud Engineering OJT modules with instant scoring and automated sheet recording.</p>
              </div>
              <div class="lg:col-span-5 flex flex-col gap-2">
                <label class="flex flex-col gap-2">
                  <span class="text-sm font-medium text-on-surface">Candidate Name</span>
                  <div class="relative flex items-center">
                    <span class="material-symbols-outlined absolute left-3.5 text-glowing-cyan text-lg pointer-events-none">badge</span>
                    <input id="studentNameInput" type="text" value="\${escapeHtml(state.studentName)}" placeholder="Enter Your Full Name" class="w-full pl-11 pr-3 py-3 rounded-lg bg-surface border \${state.nameGateError ? 'border-error' : 'border-outline-variant'} text-on-surface placeholder-on-surface-variant/65 text-base focus:outline-none focus:border-glowing-cyan" />
                  </div>
                </label>
                \${state.nameGateError ? '<p class="text-xs text-error">' + escapeHtml(state.nameGateError) + '</p>' : '<p class="text-xs text-on-surface-variant">Saved locally in your browser before launching any module.</p>'}
              </div>
            </div>
            <div class="pt-5 border-t border-outline-variant/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm">
              <div class="flex flex-wrap items-center gap-x-5 gap-y-1">
                <span>Completed: <strong class="font-mono text-on-surface">\${completedCount}/17</strong></span>
                <span>Progress: <strong class="font-mono text-glowing-cyan">\${pct}%</strong></span>
                <span>Average: <strong class="font-mono text-success">\${avg !== null ? avg + '%' : '—'}</strong></span>
              </div>
              <div class="w-full sm:w-56 h-2 rounded-full bg-surface overflow-hidden">
                <div class="h-full bg-glowing-cyan" style="width:\${pct}%"></div>
              </div>
            </div>
          </section>
          <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">\${cards}</section>
        </main>\`;
    }

    function renderModule(id) {
      const mod = MODULES.find(m => m.id === id);
      if (!mod) return renderHome();

      if (!state.studentName.trim()) {
        return \`
          <main class="max-w-xl mx-auto px-4 py-12">
            <section class="rounded-xl bg-surface-container border border-outline-variant p-6 sm:p-8 flex flex-col gap-5">
              <div>
                <p class="font-mono text-xs text-glowing-cyan">\${mod.code} · \${escapeHtml(mod.nosCode)}</p>
                <h1 class="font-headline text-2xl font-bold text-on-surface mt-1">\${escapeHtml(mod.title)}</h1>
                <p class="text-sm text-on-surface-variant mt-2">Enter your name to begin this module.</p>
              </div>
              <input id="gateNameInput" type="text" placeholder="Enter Your Full Name" class="w-full px-4 py-3 rounded-lg bg-surface border border-outline-variant text-on-surface focus:outline-none focus:border-glowing-cyan" />
              <div class="flex items-center justify-between">
                <a href="#/home" class="text-sm text-on-surface-variant hover:text-on-surface">Back to Hub</a>
                <button id="unlockModBtn" class="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold">Begin Module</button>
              </div>
            </section>
          </main>\`;
      }

      const answered = Object.keys(state.quizAnswers).length;
      const questionsHtml = mod.questions.map(q => {
        const picked = state.quizAnswers[q.id];
        const qCode = 'Q' + String(q.number).padStart(2, '0');
        const opts = q.options.map((opt, idx) => {
          const sel = picked === idx;
          return \`
            <button type="button" data-q="\${q.id}" data-opt="\${idx}" class="w-full min-h-[48px] text-left rounded-lg border px-4 py-3 flex items-start gap-3 transition-all \${sel ? 'bg-cyan-tint/70 border-glowing-cyan text-on-surface' : 'bg-surface/85 border-outline-variant text-on-surface-variant hover:border-outline'}">
              <span class="mt-0.5 w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 \${sel ? 'bg-glowing-cyan text-on-glowing-cyan' : 'bg-surface-container-high text-on-surface-variant'}">\${LETTERS[idx]}</span>
              <span class="text-sm sm:text-base text-on-surface leading-relaxed">\${escapeHtml(opt)}</span>
            </button>\`;
        }).join('');
        return \`
          <article id="q-\${q.id}" class="rounded-xl bg-surface-container/85 border \${picked !== undefined ? 'border-glowing-cyan/40' : 'border-outline-variant'} p-5 sm:p-6 flex flex-col gap-4">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="font-bold text-glowing-cyan">\${qCode}</span>
              <span class="\${picked !== undefined ? 'text-success' : 'text-on-surface-variant'}">\${picked !== undefined ? 'Selected ' + LETTERS[picked] : 'Unanswered'}</span>
            </div>
            \${q.quote ? getQuoteHtml(q.quote) : ''}
            \${q.visualId ? getVisualSvg(q.visualId, false) : ''}
            <h2 class="font-headline text-base sm:text-lg font-semibold text-on-surface leading-snug">\${escapeHtml(q.prompt)}</h2>
            <div class="grid grid-cols-1 gap-2.5">\${opts}</div>
          </article>\`;
      }).join('');

      return \`
        <main class="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
          <section class="rounded-xl bg-surface-container/90 border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
            <a href="#/home" class="inline-flex items-center gap-1.5 text-xs sm:text-sm text-on-surface-variant hover:text-glowing-cyan w-fit">← Back to Home Hub</a>
            <p class="font-mono text-xs sm:text-sm text-glowing-cyan">\${mod.code} · \${escapeHtml(mod.nosCode)} · 10 Questions</p>
            <h1 class="font-headline text-2xl sm:text-3xl font-bold text-on-surface">\${escapeHtml(mod.title)}</h1>
            <p class="text-xs sm:text-sm text-on-surface-variant">Candidate: <strong class="text-on-surface">\${escapeHtml(state.studentName.trim())}</strong> · <span class="font-mono text-on-cyan-tint">\${answered}/10 Answered</span></p>
          </section>
          <section class="flex flex-col gap-5">\${questionsHtml}</section>
          <section class="rounded-xl bg-surface-container border border-outline-variant p-5 sm:p-6 flex flex-col gap-3">
            \${state.quizError ? '<p class="text-xs sm:text-sm text-warning">' + escapeHtml(state.quizError) + '</p>' : ''}
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p class="font-mono text-xs sm:text-sm text-on-surface-variant">\${answered} of 10 answered</p>
              <button id="submitModBtn" data-mod="\${mod.id}" class="px-6 py-3 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm sm:text-base font-bold hover:brightness-110">Submit Module</button>
            </div>
          </section>
        </main>\`;
    }

    function renderResult(id) {
      const mod = MODULES.find(m => m.id === id);
      const att = state.attempts[id];
      if (!mod || !att) {
        return '<main class="max-w-xl mx-auto px-4 py-12 text-center"><p class="text-on-surface-variant mb-4">No completed attempt found for this module yet.</p><a href="#/module/' + id + '" class="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan font-bold">Launch Module</a></main>';
      }
      const rank = getRank(att.percentage);
      const r = 64, circ = 2 * Math.PI * r;
      const offset = circ * (1 - att.percentage / 100);
      const badgeCls = rank.tone === 'success' ? 'bg-success-container text-on-success-container border-success/40' : rank.tone === 'cyan' ? 'bg-cyan-tint text-on-cyan-tint border-glowing-cyan/40' : 'bg-warning-container text-on-warning-container border-warning/40';
      const syncPill = att.syncStatus === 'recorded'
        ? '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-success-container text-on-success-container border border-success/40 text-xs font-medium"><span class="material-symbols-outlined text-sm">cloud_done</span>Result recorded!</span>'
        : '<span class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-tint text-on-cyan-tint border border-glowing-cyan/30 text-xs font-medium">Recording result...</span>';

      const reviewHtml = mod.questions.map(q => {
        const picked = att.answers[q.id];
        const ok = picked === q.correctIndex;
        const opts = q.options.map((opt, idx) => {
          const isAns = idx === q.correctIndex;
          const isPick = idx === picked;
          const cls = isAns ? 'bg-success-container/60 border-success/60 text-on-surface' : isPick ? 'bg-error-container/60 border-error/60 text-on-surface' : 'bg-surface/70 border-outline-variant/70 text-on-surface-variant';
          const tag = isAns ? (isPick ? 'Your Answer · Correct' : 'Correct Answer') : (isPick ? 'Your Answer' : '');
          return '<div class="rounded-lg border px-3.5 py-2.5 flex items-start justify-between gap-3 ' + cls + '"><div class="flex items-start gap-3"><span class="w-6 h-6 rounded-md font-mono text-xs font-bold flex items-center justify-center shrink-0 bg-surface-container-high">' + LETTERS[idx] + '</span><span class="text-sm">' + escapeHtml(opt) + '</span></div>' + (tag ? '<span class="font-mono text-[11px] font-bold shrink-0">' + tag + '</span>' : '') + '</div>';
        }).join('');
        return \`
          <article class="rounded-xl bg-surface-container/85 border \${ok ? 'border-success/35' : 'border-error/40'} p-5 flex flex-col gap-3">
            <div class="flex items-center justify-between text-xs font-mono">
              <span class="text-on-surface-variant">Q\${String(q.number).padStart(2, '0')}</span>
              <span class="\${ok ? 'text-success' : 'text-error'} font-bold">\${ok ? 'Correct' : 'Incorrect'}</span>
            </div>
            \${q.quote ? getQuoteHtml(q.quote) : ''}
            \${q.visualId ? getVisualSvg(q.visualId, true) : ''}
            <h3 class="font-headline text-base font-semibold text-on-surface">\${escapeHtml(q.prompt)}</h3>
            <div class="grid grid-cols-1 gap-2">\${opts}</div>
          </article>\`;
      }).join('');

      return \`
        <main class="max-w-4xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
          <section class="rounded-xl bg-surface-container/90 border border-outline-variant p-6 sm:p-8 flex flex-col gap-6">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <a href="#/home" class="text-xs sm:text-sm text-on-surface-variant hover:text-glowing-cyan">← Back to Home Hub</a>
              \${syncPill}
            </div>
            <div class="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div class="md:col-span-5 flex justify-center">
                <div class="relative w-44 h-44 flex items-center justify-center">
                  <svg viewBox="0 0 160 160" class="w-full h-full -rotate-90">
                    <circle cx="80" cy="80" r="\${r}" fill="none" stroke="#22273B" stroke-width="12"/>
                    <circle id="ringArc" cx="80" cy="80" r="\${r}" fill="none" stroke="\${rank.color}" stroke-width="12" stroke-linecap="round" stroke-dasharray="\${circ}" stroke-dashoffset="\${circ}" data-target="\${offset}" style="transition:stroke-dashoffset 700ms cubic-bezier(0.22,1,0.36,1)"/>
                  </svg>
                  <div class="absolute inset-0 flex flex-col items-center justify-center">
                    <span class="font-headline text-4xl font-bold tabular-nums">\${att.percentage}%</span>
                    <span class="font-mono text-xs text-on-surface-variant">\${att.correct} / \${att.total} Correct</span>
                  </div>
                </div>
              </div>
              <div class="md:col-span-7 flex flex-col gap-3 items-center md:items-start text-center md:text-left">
                <p class="font-mono text-xs sm:text-sm text-glowing-cyan">\${mod.code} · \${escapeHtml(mod.nosCode)}</p>
                <h1 class="font-headline text-2xl sm:text-3xl font-bold">\${escapeHtml(mod.title)}</h1>
                <span class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-sm font-semibold \${badgeCls}"><span class="material-symbols-outlined text-base">\${rank.icon}</span>\${rank.label}</span>
                <p class="text-sm text-on-surface-variant">\${rank.desc}</p>
                <div class="flex flex-wrap gap-3 pt-2">
                  \${mod.id < 17 ? '<a href="#/module/' + (mod.id + 1) + '" class="px-5 py-2.5 rounded-lg bg-glowing-cyan text-on-glowing-cyan text-sm font-bold">Next Module →</a>' : ''}
                  <a href="#/module/\${mod.id}" class="px-4 py-2.5 rounded-lg bg-surface-container-high text-sm font-medium">Retake Module</a>
                </div>
              </div>
            </div>
          </section>
          <section class="flex flex-col gap-4">
            <h2 class="font-headline text-xl font-bold">Question-by-Question Answer Review</h2>
            \${reviewHtml}
          </section>
        </main>\`;
    }

    let lastRouteKey = '';
    function render() {
      const route = parseRoute();
      const key = route.page + ':' + (route.id || '');
      if (route.page === 'module' && key !== lastRouteKey) {
        state.quizAnswers = {};
        state.quizError = '';
      }
      lastRouteKey = key;

      const root = document.getElementById('app');
      let body = '';
      if (route.page === 'module') body = renderModule(route.id);
      else if (route.page === 'result') body = renderResult(route.id);
      else body = renderHome();
      root.innerHTML = renderTopBar(route) + body;

      const nameInput = document.getElementById('studentNameInput');
      if (nameInput) {
        nameInput.addEventListener('input', (e) => {
          state.studentName = e.target.value;
          state.nameGateError = '';
          saveState();
        });
      }

      document.querySelectorAll('[data-launch]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (!state.studentName.trim()) {
            state.nameGateError = 'Please enter your full name before launching a module.';
            render();
            const inp = document.getElementById('studentNameInput');
            if (inp) inp.focus();
            return;
          }
          navigate('#/module/' + btn.getAttribute('data-launch'));
        });
      });

      const unlockBtn = document.getElementById('unlockModBtn');
      if (unlockBtn) {
        unlockBtn.addEventListener('click', () => {
          const inp = document.getElementById('gateNameInput');
          const val = (inp && inp.value || '').trim();
          if (!val) return;
          state.studentName = val;
          saveState();
          render();
        });
      }

      document.querySelectorAll('[data-q]').forEach(btn => {
        btn.addEventListener('click', () => {
          state.quizAnswers[btn.getAttribute('data-q')] = Number(btn.getAttribute('data-opt'));
          state.quizError = '';
          render();
        });
      });

      const submitBtn = document.getElementById('submitModBtn');
      if (submitBtn) {
        submitBtn.addEventListener('click', () => {
          const modId = Number(submitBtn.getAttribute('data-mod'));
          const mod = MODULES.find(m => m.id === modId);
          const missing = mod.questions.find(q => state.quizAnswers[q.id] === undefined);
          if (missing) {
            state.quizError = 'Please answer all 10 questions before submitting. Next unanswered: Q' + String(missing.number).padStart(2, '0');
            render();
            const el = document.getElementById('q-' + missing.id);
            if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
          let correct = 0;
          mod.questions.forEach(q => { if (state.quizAnswers[q.id] === q.correctIndex) correct++; });
          const total = mod.questions.length;
          const percentage = Math.round((correct / total) * 100);
          state.attempts[modId] = {
            moduleId: modId,
            studentName: state.studentName.trim(),
            correct,
            total,
            percentage,
            answers: { ...state.quizAnswers },
            completedAt: new Date().toISOString(),
            syncStatus: 'submitting'
          };
          saveState();
          navigate('#/result/' + modId);
          sendToSheets({
            studentName: state.studentName.trim(),
            moduleNumber: mod.id,
            moduleTitle: mod.title,
            correct,
            total,
            percentage
          }, modId);
        });
      }

      const ring = document.getElementById('ringArc');
      if (ring) {
        requestAnimationFrame(() => {
          setTimeout(() => { ring.style.strokeDashoffset = ring.getAttribute('data-target'); }, 80);
        });
      }
    }

    window.addEventListener('hashchange', render);
    if (!window.location.hash) window.history.replaceState(null, '', '#/home');
    render();
  </script>
</body>
</html>`;
}

export function downloadStandaloneHtml(): void {
  const html = buildStandaloneHtmlString();
  const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'index.html';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
