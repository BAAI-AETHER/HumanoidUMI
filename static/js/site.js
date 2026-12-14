/**
 * BifrostUMI Project Page — Interactive Controller (Zero-dependency ES Module)
 */

export const TASKS = [
  {
    id: 'bread',
    n: '01',
    title: 'Cluttered tabletop pick\u2011and\u2011place',
    short: 'Pick\u2011and\u2011place',
    webm: 'static/media/videos/bread.webm',
    src: 'static/media/videos/bread.mp4',
    poster: 'static/media/posters/bread.webp',
    ratio: '4x3',
    width: 960,
    height: 720,
    duration: 16.1,
    category: 'Single\u2011arm',
    tags: ['Wrist\u2011view grounding', 'Clutter'],
    desc: 'Localize the bread among distractors, grasp it, and place it on the target plate.',
    kpi: { ours: 95, ablation: 25, ablationLabel: 'w/o SKR', fig: 6 }
  },
  {
    id: 'bimanual',
    n: '02',
    title: 'Bimanual vegetable collection',
    short: 'Bimanual',
    webm: 'static/media/videos/bimanual.webm',
    src: 'static/media/videos/bimanual.mp4',
    poster: 'static/media/posters/bimanual.webp',
    ratio: '4x3',
    width: 960,
    height: 720,
    duration: 10.0,
    category: 'Bimanual',
    tags: ['Two\u2011arm sequencing', 'Distinct targets'],
    desc: 'The right hand places an eggplant, then the left hand places a cucumber \u2014 two arms, two targets, one feasible whole\u2011body posture.',
    kpi: { ours: 85, ablation: 15, ablationLabel: 'w/o SKR', fig: 6 }
  },
  {
    id: 'shooting',
    n: '03',
    title: 'Dynamic ball\u2011shooting',
    short: 'Ball\u2011shooting',
    webm: 'static/media/videos/shooting.webm',
    src: 'static/media/videos/shooting.mp4',
    poster: 'static/media/posters/shooting.webp',
    ratio: '4x3',
    width: 960,
    height: 720,
    duration: 4.0,
    category: 'Dynamic',
    tags: ['Timed release', 'Latency matching'],
    desc: 'Wind up, release at the right instant, and hit the target. Requires latency matching across camera, gripper, and actuation.',
    kpi: { ours: 90, ablation: 0, ablationLabel: 'w/o latency matching', fig: 6 }
  },
  {
    id: 'bentover',
    n: '04',
    title: 'Under\u2011table waste disposal',
    short: 'Under\u2011table disposal',
    webm: 'static/media/videos/bentover.webm',
    src: 'static/media/videos/bentover.mp4',
    poster: 'static/media/posters/bentover.webp',
    ratio: '4x3',
    width: 960,
    height: 720,
    duration: 9.8,
    category: 'Whole\u2011body',
    tags: ['Step back', 'Knee & torso bend'],
    desc: 'Grasp a paper ball, step backward, bend knees and torso, and release it into a bin beneath the table.',
    kpi: { ours: 90, ablation: 65, ablationLabel: 'w/o knee keypoints', fig: 7 }
  },
  {
    id: 'walk',
    n: '05',
    title: 'Walking coffee delivery',
    short: 'Walk + coffee',
    webm: 'static/media/videos/walk.webm',
    src: 'static/media/videos/walk.mp4',
    poster: 'static/media/posters/walk.webp',
    ratio: 'ultrawide',
    width: 1440,
    height: 600,
    duration: 5.8,
    category: 'Loco\u2011manipulation',
    tags: ['Natural gait', 'Stable stop', 'Handover'],
    desc: 'Walk forward with a natural gait, come to a stable stop, and hand over the coffee.',
    kpi: { ours: 85, ablation: 55, ablationLabel: 'w/o knee keypoints', fig: 7 },
    extra: '61\u00d7 more valid demos than teleoperation (novice, 10 min)'
  }
];

const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
const desktopTabsQuery = window.matchMedia('(min-width: 1024px)');

const prefs = {
  reducedMotion: reducedMotionQuery.matches,
  saveData: Boolean(navigator.connection && navigator.connection.saveData)
};

function canAutoplay() {
  return !prefs.reducedMotion && !prefs.saveData;
}

function formatTime(sec, roundUp = false) {
  const safe = Number.isFinite(sec) && sec >= 0 ? (roundUp ? Math.round(sec) : Math.floor(sec)) : 0;
  const mins = Math.floor(safe / 60);
  const rem = safe % 60;
  return `${mins}:${String(rem).padStart(2, '0')}`;
}

function setIcon(svgUse, symbolId) {
  if (!svgUse) return;
  svgUse.setAttribute('href', `#${symbolId}`);
}

let announceTimer = 0;
function announce(message) {
  const sr = document.getElementById('sr-status');
  if (!sr) return;
  sr.textContent = '';
  clearTimeout(announceTimer);
  announceTimer = window.setTimeout(() => {
    sr.textContent = message;
  }, 30);
}

/* --------------------------------------------------------------------------
   1. Sticky Navigation, Scrollspy & Mobile Dropdown
   -------------------------------------------------------------------------- */
function initNav() {
  const nav = document.getElementById('site-nav');
  const sentinel = document.getElementById('nav-sentinel');
  const menuBtn = document.getElementById('nav-menu-btn');
  const dropdown = document.getElementById('nav-menu');
  const navLinks = Array.from(document.querySelectorAll('.nav__link[data-section], .nav-dropdown__link[data-section]'));

  if (nav && sentinel && 'IntersectionObserver' in window) {
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        nav.classList.toggle('is-scrolled', !entry.isIntersecting);
      },
      { threshold: 0 }
    );
    scrollObserver.observe(sentinel);
  }

  // Scrollspy across main sections
  const sections = Array.from(document.querySelectorAll('main > section[id]'));
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const setActive = (id) => {
      for (const link of navLinks) {
        const match = link.dataset.section === id;
        if (match) {
          link.setAttribute('aria-current', 'true');
        } else {
          link.removeAttribute('aria-current');
        }
      }
    };

    const spy = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    for (const sec of sections) spy.observe(sec);
  }

  // Mobile dropdown
  if (!menuBtn || !dropdown) return;

  const openMenu = () => {
    dropdown.hidden = false;
    menuBtn.setAttribute('aria-expanded', 'true');
  };

  const closeMenu = (restoreFocus = false) => {
    if (dropdown.hidden) return;
    dropdown.hidden = true;
    menuBtn.setAttribute('aria-expanded', 'false');
    if (restoreFocus) menuBtn.focus();
  };

  menuBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (dropdown.hidden) openMenu();
    else closeMenu(false);
  });

  dropdown.addEventListener('click', (e) => {
    if (e.target.closest('a, button')) {
      closeMenu(false);
    }
  });

  document.addEventListener('click', (e) => {
    if (!dropdown.hidden && !dropdown.contains(e.target) && !menuBtn.contains(e.target)) {
      closeMenu(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !dropdown.hidden) {
      e.preventDefault();
      closeMenu(true);
    }
  });
}

/* --------------------------------------------------------------------------
   2. Hero Ultrawide Teaser Banner
   -------------------------------------------------------------------------- */
function initTeaser() {
  const banner = document.getElementById('hero-banner');
  const video = document.getElementById('hero-video');
  const toggleBtn = document.getElementById('hero-toggle');
  const toggleIcon = document.getElementById('hero-toggle-icon');

  if (!banner || !video || !toggleBtn) return null;

  let userPaused = false;
  let inView = true;

  const syncToggleUI = (isPlaying) => {
    toggleBtn.setAttribute('aria-pressed', String(!isPlaying));
    toggleBtn.setAttribute('aria-label', isPlaying ? 'Pause teaser video' : 'Play teaser video');
    setIcon(toggleIcon, isPlaying ? 'i-pause' : 'i-play');
  };

  const safePlay = () => {
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        syncToggleUI(true);
      }).catch((err) => {
        console.info('[teaser] playback prevented:', err.name || err.message);
        syncToggleUI(false);
      });
    } else {
      syncToggleUI(!video.paused);
    }
  };

  video.addEventListener('play', () => syncToggleUI(true));
  video.addEventListener('pause', () => syncToggleUI(false));

  toggleBtn.addEventListener('click', () => {
    if (video.paused) {
      userPaused = false;
      safePlay();
    } else {
      userPaused = true;
      video.pause();
    }
  });

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          if (!userPaused && canAutoplay()) safePlay();
        } else {
          video.pause();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(banner);
  }

  if (canAutoplay()) {
    safePlay();
  } else {
    video.pause();
    syncToggleUI(false);
  }

  return {
    onPrefsChange() {
      if (prefs.reducedMotion) {
        video.pause();
        syncToggleUI(false);
      }
    }
  };
}

/* --------------------------------------------------------------------------
   3. Results Video Theater
   -------------------------------------------------------------------------- */
function initTheater() {
  const tablist = document.getElementById('task-tablist');
  const panel = document.getElementById('task-panel');
  const stage = document.getElementById('theater-stage');
  const frame = document.getElementById('theater-frame');
  const video = document.getElementById('theater-video');
  const printImg = document.getElementById('theater-print-poster');
  const frameProgress = document.getElementById('frame-progress-fill');

  const loadingOverlay = document.getElementById('theater-loading');
  const pausedOverlay = document.getElementById('theater-paused');
  const centerPlayBtn = document.getElementById('theater-center-play');
  const errorOverlay = document.getElementById('theater-error');
  const retryBtn = document.getElementById('theater-retry');
  const openMp4Link = document.getElementById('theater-open-mp4');

  const playBtn = document.getElementById('theater-play-btn');
  const playBtnIcon = document.getElementById('theater-play-icon');
  const restartBtn = document.getElementById('theater-restart-btn');
  const speedBtns = Array.from(document.querySelectorAll('.speed-btn[data-speed]'));
  const timecodeEl = document.getElementById('theater-timecode');
  const fsBtn = document.getElementById('theater-fs-btn');

  // Task info panel nodes
  const infoTitle = document.getElementById('task-title');
  const infoDesc = document.getElementById('task-desc');
  const infoTags = document.getElementById('task-tags');
  const infoExtra = document.getElementById('task-extra');
  const infoExtraLink = document.getElementById('task-extra-link');
  const kpiOursVal = document.getElementById('kpi-ours-val');
  const kpiOursBar = document.getElementById('kpi-ours-bar');
  const kpiAblLabel = document.getElementById('kpi-abl-label');
  const kpiAblVal = document.getElementById('kpi-abl-val');
  const kpiAblBar = document.getElementById('kpi-abl-bar');
  const kpiFootLink = document.getElementById('kpi-foot-link');
  const kpiDelta = document.getElementById('kpi-delta');
  const hudTask = document.getElementById('hud-task');

  if (!tablist || !stage || !frame || !video) return null;

  // Replace native controls with custom bar when JS is active
  video.removeAttribute('controls');

  const tabs = Array.from(tablist.querySelectorAll('.task-tab[data-task]'));
  const taskById = new Map(TASKS.map((t) => [t.id, t]));
  const prefetchedPosters = new Set();
  const prefetchedVideos = new Set();
  const preferWebm = Boolean(video.canPlayType && video.canPlayType('video/webm; codecs="vp9"') === 'probably');

  let currentTask = TASKS[0];
  let currentSpeed = 1;
  let state = 'idle'; // idle | loading | playing | paused | error
  let userPaused = false;
  let inView = false;
  let hasAssignedSrc = false;
  let activeSrc = '';
  let fellBackToMp4 = false;

  const resolveVideoSrc = (task, forceMp4 = false) => (!forceMp4 && preferWebm && task.webm ? task.webm : task.src);

  const prefetchVideo = (url) => {
    if (!url || prefs.saveData || prefetchedVideos.has(url)) return;
    prefetchedVideos.add(url);
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.as = 'video';
    link.href = url;
    document.head.appendChild(link);
  };

  let rafId = 0;
  let spinnerTimer = 0;
  let loadTimeoutTimer = 0;
  let switchTimer = 0;

  const syncOrientation = () => {
    tablist.setAttribute('aria-orientation', desktopTabsQuery.matches ? 'vertical' : 'horizontal');
  };
  syncOrientation();
  desktopTabsQuery.addEventListener('change', syncOrientation);

  // Check fullscreen capability
  const canFullscreen = Boolean(
    frame.requestFullscreen ||
    frame.webkitRequestFullscreen ||
    video.webkitEnterFullscreen
  );
  if (fsBtn && !canFullscreen) {
    fsBtn.hidden = true;
  }

  const clearTimers = () => {
    clearTimeout(spinnerTimer);
    clearTimeout(loadTimeoutTimer);
  };

  const stopProgressLoop = () => {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  const setProgress = (fraction) => {
    const clamped = Math.max(0, Math.min(1, Number.isFinite(fraction) ? fraction : 0));
    if (frameProgress) {
      frameProgress.style.transform = `scaleX(${clamped})`;
    }
    const activeTab = tabs.find((t) => t.dataset.task === currentTask.id);
    if (activeTab) {
      const fill = activeTab.querySelector('.task-tab__bar-fill');
      if (fill) fill.style.transform = `scaleX(${clamped})`;
    }
  };

  const clearInactiveTabProgress = () => {
    for (const tab of tabs) {
      const fill = tab.querySelector('.task-tab__bar-fill');
      if (fill) fill.style.transform = 'scaleX(0)';
    }
  };

  const updateTimecode = () => {
    if (!timecodeEl) return;
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : currentTask.duration;
    const durRounded = Math.round(dur);
    const cur = Math.min(durRounded, Number.isFinite(video.currentTime) ? Math.floor(video.currentTime) : 0);
    timecodeEl.textContent = `${formatTime(cur)} / ${formatTime(durRounded, true)}`;
  };

  const tickProgress = () => {
    if (video.paused || video.ended || state !== 'playing') {
      stopProgressLoop();
      return;
    }
    const dur = Number.isFinite(video.duration) && video.duration > 0 ? video.duration : currentTask.duration;
    setProgress(dur > 0 ? video.currentTime / dur : 0);
    updateTimecode();
    rafId = requestAnimationFrame(tickProgress);
  };

  const setState = (next) => {
    state = next;
    const isPlaying = next === 'playing';
    const isPaused = next === 'paused' || next === 'idle';
    const isError = next === 'error';

    if (playBtn) {
      playBtn.setAttribute('aria-label', isPlaying ? 'Pause video' : 'Play video');
      setIcon(playBtnIcon, isPlaying ? 'i-pause' : 'i-play');
    }

    if (pausedOverlay) {
      pausedOverlay.hidden = !isPaused;
    }

    if (errorOverlay) {
      errorOverlay.hidden = !isError;
    }

    if (next !== 'loading' && loadingOverlay) {
      clearTimeout(spinnerTimer);
      loadingOverlay.hidden = true;
    }

    if (next !== 'loading') {
      clearTimeout(loadTimeoutTimer);
    }

    if (isPlaying) {
      stopProgressLoop();
      rafId = requestAnimationFrame(tickProgress);
    } else {
      stopProgressLoop();
    }
  };

  const scheduleLoadingIndicators = () => {
    clearTimers();
    if (loadingOverlay) loadingOverlay.hidden = true;
    spinnerTimer = window.setTimeout(() => {
      if (state === 'loading' && loadingOverlay) {
        loadingOverlay.hidden = false;
      }
    }, 400);

    loadTimeoutTimer = window.setTimeout(() => {
      if (state === 'loading') {
        console.warn('[theater] video load timed out after 15s:', currentTask.src);
        enterErrorState();
      }
    }, 15000);
  };

  const enterErrorState = () => {
    clearTimers();
    video.pause();
    if (openMp4Link) {
      openMp4Link.href = currentTask.src;
    }
    setState('error');
  };

  const ensureSourceAssigned = () => {
    if (hasAssignedSrc) return;
    hasAssignedSrc = true;
    fellBackToMp4 = false;
    activeSrc = resolveVideoSrc(currentTask, false);
    video.preload = prefs.saveData ? 'metadata' : 'auto';
    video.defaultPlaybackRate = currentSpeed;
    video.src = activeSrc;
    video.load();
    video.playbackRate = currentSpeed;
  };

  const safePlay = () => {
    if (state === 'error') return;
    ensureSourceAssigned();
    video.playbackRate = currentSpeed;
    if (video.readyState < 3) {
      setState('loading');
      scheduleLoadingIndicators();
    }
    const p = video.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        video.playbackRate = currentSpeed;
        setState('playing');
      }).catch((err) => {
        if (err && err.name === 'AbortError') return;
        console.info('[theater] playback prevented:', err ? (err.name || err.message) : 'unknown');
        setState('paused');
      });
    }
  };

  const renderTaskInfo = (task) => {
    if (infoTitle) infoTitle.textContent = task.title;
    if (infoDesc) infoDesc.textContent = task.desc;
    if (infoTags) {
      infoTags.innerHTML = '';
      const catChip = document.createElement('span');
      catChip.className = 'chip chip--accent';
      catChip.textContent = task.category;
      infoTags.appendChild(catChip);
      for (const tag of task.tags) {
        const chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = tag;
        infoTags.appendChild(chip);
      }
    }
    if (infoExtra && infoExtraLink) {
      if (task.extra) {
        infoExtra.hidden = false;
        infoExtraLink.textContent = `${task.extra} \u2192`;
      } else {
        infoExtra.hidden = true;
      }
    }
    if (kpiOursVal) kpiOursVal.textContent = `${task.kpi.ours}%`;
    if (kpiOursBar) kpiOursBar.style.width = `${task.kpi.ours}%`;
    if (kpiAblLabel) kpiAblLabel.textContent = task.kpi.ablationLabel;
    if (kpiAblVal) kpiAblVal.textContent = `${task.kpi.ablation}%`;
    if (kpiAblBar) kpiAblBar.style.width = `${task.kpi.ablation}%`;
    if (kpiDelta) {
      const delta = task.kpi.ours - task.kpi.ablation;
      kpiDelta.textContent = `${delta >= 0 ? '+' : '\u2212'}${Math.abs(delta)} pts`;
    }
    if (hudTask) {
      const idx = TASKS.findIndex((t) => t.id === task.id);
      if (idx !== -1) {
        const pad = (n) => String(n).padStart(2, '0');
        hudTask.textContent = `Task ${pad(idx + 1)} / ${pad(TASKS.length)}`;
      }
    }
    if (kpiFootLink) {
      kpiFootLink.href = `#fig-${task.kpi.fig}`;
      kpiFootLink.textContent = `Ablation from Fig. ${task.kpi.fig}`;
    }
  };

  const applyVideoForTask = (task, shouldStart) => {
    frame.classList.toggle('frame--4x3', task.ratio === '4x3');
    frame.classList.toggle('frame--ultrawide', task.ratio === 'ultrawide');
    video.width = task.width;
    video.height = task.height;
    video.poster = task.poster;
    video.setAttribute('aria-label', `${task.title}: ${task.desc}`);
    stage.setAttribute('aria-label', `Video: ${task.title}`);
    if (printImg) {
      printImg.src = task.poster;
      printImg.alt = `${task.title} video preview frame`;
    }
    if (openMp4Link) {
      openMp4Link.href = task.src;
    }

    hasAssignedSrc = true;
    fellBackToMp4 = false;
    activeSrc = resolveVideoSrc(task, false);
    video.preload = prefs.saveData ? 'metadata' : 'auto';
    video.defaultPlaybackRate = currentSpeed;
    video.src = activeSrc;
    video.load();
    video.playbackRate = currentSpeed;
    setProgress(0);
    updateTimecode();

    if (shouldStart) {
      setState('loading');
      scheduleLoadingIndicators();
      safePlay();
    } else {
      setState('paused');
    }
  };

  const selectTask = (id, options = {}) => {
    const { announceChange = true, updateHash = true, userInitiated = false } = options;
    const task = taskById.get(id);
    if (!task) return;

    const isSame = task.id === currentTask.id && hasAssignedSrc && state !== 'error';
    currentTask = task;
    userPaused = false;
    clearTimers();
    clearInactiveTabProgress();

    for (const tab of tabs) {
      const selected = tab.dataset.task === task.id;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (selected && panel) {
        panel.setAttribute('aria-labelledby', tab.id);
      }
      if (selected && !desktopTabsQuery.matches) {
        tab.scrollIntoView({ inline: 'center', block: 'nearest' });
      }
    }

    renderTaskInfo(task);

    if (updateHash) {
      try {
        history.replaceState(null, '', `#results-${task.id}`);
      } catch (err) {
        console.info('[theater] replaceState skipped:', err.message);
      }
    }

    if (announceChange) {
      announce(`Now showing: ${task.title}, ${Math.round(task.duration)} seconds.`);
    }

    if (isSame) {
      if (userInitiated && !prefs.reducedMotion) safePlay();
      return;
    }

    const shouldStart = userInitiated ? !prefs.reducedMotion : (inView && canAutoplay());

    clearTimeout(switchTimer);
    if (prefs.reducedMotion) {
      frame.classList.remove('is-switching');
      applyVideoForTask(task, shouldStart);
    } else {
      frame.classList.add('is-switching');
      switchTimer = window.setTimeout(() => {
        applyVideoForTask(task, shouldStart);
        requestAnimationFrame(() => {
          frame.classList.remove('is-switching');
        });
      }, 120);
    }
  };

  // Tab clicks, keyboard roving tabindex (manual activation), and poster prefetch
  tabs.forEach((tab, idx) => {
    let prefetchTimer = 0;

    tab.addEventListener('click', () => {
      selectTask(tab.dataset.task, { announceChange: true, updateHash: true, userInitiated: true });
    });

    tab.addEventListener('pointerenter', () => {
      const t = taskById.get(tab.dataset.task);
      if (!t) return;
      prefetchTimer = window.setTimeout(() => {
        if (!prefetchedPosters.has(t.poster)) {
          const img = new Image();
          img.src = t.poster;
          prefetchedPosters.add(t.poster);
        }
        prefetchVideo(resolveVideoSrc(t, false));
      }, 150);
    });

    tab.addEventListener('pointerleave', () => {
      clearTimeout(prefetchTimer);
    });

    tab.addEventListener('keydown', (e) => {
      const isVertical = desktopTabsQuery.matches;
      const nextKey = isVertical ? 'ArrowDown' : 'ArrowRight';
      const prevKey = isVertical ? 'ArrowUp' : 'ArrowLeft';
      let targetIndex = -1;

      if (e.key === nextKey) targetIndex = (idx + 1) % tabs.length;
      else if (e.key === prevKey) targetIndex = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') targetIndex = 0;
      else if (e.key === 'End') targetIndex = tabs.length - 1;
      else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectTask(tab.dataset.task, { announceChange: true, updateHash: true, userInitiated: true });
        return;
      }

      if (targetIndex >= 0) {
        e.preventDefault();
        for (const t of tabs) t.tabIndex = -1;
        tabs[targetIndex].tabIndex = 0;
        tabs[targetIndex].focus();
      }
    });
  });

  // Video element events
  video.addEventListener('loadedmetadata', () => {
    video.playbackRate = currentSpeed;
    updateTimecode();
  });

  video.addEventListener('canplay', () => {
    clearTimers();
    if (loadingOverlay) loadingOverlay.hidden = true;
  });

  video.addEventListener('playing', () => {
    clearTimers();
    video.playbackRate = currentSpeed;
    setState('playing');
  });

  video.addEventListener('waiting', () => {
    if (!video.paused && state !== 'error') {
      setState('loading');
      scheduleLoadingIndicators();
    }
  });

  video.addEventListener('pause', () => {
    if (state !== 'error' && state !== 'loading') {
      setState('paused');
    }
  });

  video.addEventListener('error', () => {
    if (!hasAssignedSrc) return;
    // Automatic WebM -> MP4 fallback for real media decode/network errors
    if (video.error && !fellBackToMp4 && activeSrc === currentTask.webm && currentTask.src) {
      console.info('[theater] WebM failed, falling back to MP4:', currentTask.src);
      fellBackToMp4 = true;
      activeSrc = currentTask.src;
      video.defaultPlaybackRate = currentSpeed;
      video.src = activeSrc;
      video.load();
      video.playbackRate = currentSpeed;
      safePlay();
      return;
    }
    console.warn('[theater] video error event for:', activeSrc || currentTask.src);
    enterErrorState();
  });

  // Playback controls
  const togglePlay = () => {
    if (state === 'error') {
      retryLoad();
      return;
    }
    if (video.paused || state === 'paused' || state === 'idle') {
      userPaused = false;
      safePlay();
    } else {
      userPaused = true;
      video.pause();
      setState('paused');
    }
  };

  const retryLoad = () => {
    userPaused = false;
    hasAssignedSrc = true;
    fellBackToMp4 = false;
    activeSrc = resolveVideoSrc(currentTask, false);
    setState('loading');
    scheduleLoadingIndicators();
    video.defaultPlaybackRate = currentSpeed;
    video.src = activeSrc;
    video.load();
    video.playbackRate = currentSpeed;
    safePlay();
  };

  if (playBtn) playBtn.addEventListener('click', togglePlay);
  if (centerPlayBtn) centerPlayBtn.addEventListener('click', togglePlay);
  video.addEventListener('click', togglePlay);

  if (restartBtn) {
    restartBtn.addEventListener('click', () => {
      userPaused = false;
      ensureSourceAssigned();
      video.currentTime = 0;
      setProgress(0);
      updateTimecode();
      safePlay();
    });
  }

  if (retryBtn) {
    retryBtn.addEventListener('click', retryLoad);
  }

  // Stage-scoped keyboard shortcuts (Space / K)
  stage.addEventListener('keydown', (e) => {
    if (e.target !== stage && e.target !== video) return;
    if (e.key === ' ' || e.key === 'k' || e.key === 'K') {
      e.preventDefault();
      togglePlay();
    }
  });

  // Speed segmented radiogroup (preserved across switches)
  const setSpeed = (val) => {
    currentSpeed = val;
    video.defaultPlaybackRate = val;
    video.playbackRate = val;
    for (const btn of speedBtns) {
      const active = Number(btn.dataset.speed) === val;
      btn.setAttribute('aria-checked', String(active));
      btn.tabIndex = active ? 0 : -1;
    }
  };

  speedBtns.forEach((btn, idx) => {
    btn.addEventListener('click', () => setSpeed(Number(btn.dataset.speed)));
    btn.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault();
        const next = speedBtns[(idx + 1) % speedBtns.length];
        setSpeed(Number(next.dataset.speed));
        next.focus();
      }
    });
  });

  // Fullscreen
  if (fsBtn && canFullscreen) {
    fsBtn.addEventListener('click', () => {
      if (document.fullscreenElement) {
        document.exitFullscreen().catch((err) => {
          console.info('[theater] exitFullscreen failed:', err.message);
        });
        return;
      }
      if (frame.requestFullscreen) {
        frame.requestFullscreen().catch((err) => {
          console.info('[theater] requestFullscreen failed:', err.message);
        });
      } else if (frame.webkitRequestFullscreen) {
        frame.webkitRequestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    });
  }

  // Viewport observers: 200px prefetch src & 40% visibility autoplay/pause
  if ('IntersectionObserver' in window) {
    const nearObserver = new IntersectionObserver(
      (entries, obs) => {
        if (entries.some((e) => e.isIntersecting)) {
          ensureSourceAssigned();
          obs.disconnect();
        }
      },
      { rootMargin: '200px 0px' }
    );
    nearObserver.observe(stage);

    const viewObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting && entry.intersectionRatio >= 0.4;
        if (inView) {
          if (!userPaused && canAutoplay() && state !== 'error') {
            safePlay();
          }
        } else {
          if (!video.paused) {
            video.pause();
            if (state !== 'error') setState('paused');
          }
        }
      },
      { threshold: [0, 0.4] }
    );
    viewObserver.observe(stage);
  }

  // Deep link hash (#results-{id})
  const hashMatch = window.location.hash.match(/^#results-(bread|bimanual|shooting|bentover|walk)$/);
  if (hashMatch) {
    const deepId = hashMatch[1];
    selectTask(deepId, { announceChange: false, updateHash: false, userInitiated: false });
    const resultsSec = document.getElementById('results');
    if (resultsSec) {
      requestAnimationFrame(() => resultsSec.scrollIntoView());
    }
  } else {
    renderTaskInfo(currentTask);
    updateTimecode();
    setState('paused');
  }

  return {
    onPrefsChange() {
      if (prefs.reducedMotion) {
        video.pause();
        if (state !== 'error') setState('paused');
      }
    }
  };
}

/* --------------------------------------------------------------------------
   4. Method Stage Rail Scrollspy
   -------------------------------------------------------------------------- */
function initStageRail() {
  const railLinks = Array.from(document.querySelectorAll('.stage-rail__link[data-stage]'));
  const stageEls = Array.from(document.querySelectorAll('.stage-block[data-stage]'));
  if (!railLinks.length || !stageEls.length || !('IntersectionObserver' in window)) return;

  const setActive = (stageName) => {
    for (const link of railLinks) {
      if (link.dataset.stage === stageName) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          setActive(entry.target.dataset.stage);
        }
      }
    },
    { rootMargin: '-35% 0px -50% 0px' }
  );

  for (const el of stageEls) io.observe(el);
}

/* --------------------------------------------------------------------------
   5. Native <dialog> Figure Lightbox
   -------------------------------------------------------------------------- */
function initLightbox() {
  const dialog = document.getElementById('lightbox');
  const countEl = document.getElementById('lb-count');
  const zoomBtn = document.getElementById('lb-zoom');
  const origLink = document.getElementById('lb-orig');
  const closeBtn = document.getElementById('lb-close');
  const viewport = document.getElementById('lb-viewport');
  const plate = document.getElementById('lb-plate');
  const imgEl = document.getElementById('lb-img');
  const statusEl = document.getElementById('lb-status');
  const captionEl = document.getElementById('lb-caption');
  const prevBtns = Array.from(document.querySelectorAll('[data-lb-prev]'));
  const nextBtns = Array.from(document.querySelectorAll('[data-lb-next]'));

  if (!dialog || !imgEl || typeof dialog.showModal !== 'function') return;

  const figures = Array.from(document.querySelectorAll('[data-lightbox]'));
  if (!figures.length) return;

  const items = figures.map((fig) => {
    const trigger = fig.querySelector('.plate__zoom');
    const thumb = fig.querySelector('img');
    const caption = fig.querySelector('.plate__caption');
    return {
      trigger,
      full: fig.dataset.full || (trigger ? trigger.getAttribute('href') : ''),
      orig: fig.dataset.orig || (trigger ? trigger.getAttribute('href') : ''),
      alt: thumb ? thumb.alt : '',
      captionText: caption ? caption.textContent.trim() : ''
    };
  });

  let index = 0;
  let lastTrigger = null;
  let actualSize = false;
  let loadSeq = 0;

  const preloadNeighbor = (i) => {
    const item = items[(i + items.length) % items.length];
    if (item && item.full) {
      const p = new Image();
      p.src = item.full;
    }
  };

  const setActualSize = (flag) => {
    actualSize = flag;
    dialog.classList.toggle('is-actual', flag);
    if (zoomBtn) {
      zoomBtn.setAttribute('aria-pressed', String(flag));
      zoomBtn.textContent = flag ? 'Fit to screen' : 'View at 100%';
    }
    if (viewport) {
      viewport.scrollLeft = 0;
      viewport.scrollTop = 0;
    }
  };

  const showItem = (nextIndex, animate = false) => {
    index = (nextIndex + items.length) % items.length;
    const item = items[index];
    const seq = ++loadSeq;

    setActualSize(false);
    if (countEl) countEl.textContent = `${index + 1} / ${items.length}`;
    if (origLink) origLink.href = item.orig;
    if (captionEl) captionEl.textContent = item.captionText;

    const loadNow = () => {
      if (statusEl) {
        statusEl.hidden = false;
        statusEl.innerHTML = '<span class="lightbox__spinner" aria-label="Loading figure"></span>';
      }

      const probe = new Image();
      probe.onload = () => {
        if (seq !== loadSeq) return;
        imgEl.src = item.full;
        imgEl.alt = item.alt;
        if (statusEl) statusEl.hidden = true;
        if (plate) plate.classList.remove('is-switching');
      };
      probe.onerror = () => {
        if (seq !== loadSeq) return;
        console.warn('[lightbox] failed to load image:', item.full);
        if (statusEl) {
          statusEl.hidden = false;
          statusEl.innerHTML = `<div>Image failed to load. <a href="${item.orig}" target="_blank" rel="noopener">Open original \u2197</a></div>`;
        }
        if (plate) plate.classList.remove('is-switching');
      };
      probe.src = item.full;

      preloadNeighbor(index - 1);
      preloadNeighbor(index + 1);
    };

    if (animate && !prefs.reducedMotion && plate) {
      plate.classList.add('is-switching');
      window.setTimeout(loadNow, 120);
    } else {
      loadNow();
    }
  };

  items.forEach((item, i) => {
    if (!item.trigger) return;
    item.trigger.addEventListener('click', (e) => {
      e.preventDefault();
      lastTrigger = item.trigger;
      document.documentElement.style.overflow = 'hidden';
      showItem(i, false);
      dialog.showModal();
    });
  });

  prevBtns.forEach((btn) => btn.addEventListener('click', () => showItem(index - 1, true)));
  nextBtns.forEach((btn) => btn.addEventListener('click', () => showItem(index + 1, true)));

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => setActualSize(!actualSize));
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', () => dialog.close());
  }

  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || e.target.id === 'lb-stage') {
      dialog.close();
    }
  });

  dialog.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      showItem(index - 1, true);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      showItem(index + 1, true);
    }
  });

  dialog.addEventListener('close', () => {
    document.documentElement.style.overflow = '';
    setActualSize(false);
    if (lastTrigger && typeof lastTrigger.focus === 'function') {
      lastTrigger.focus();
    }
  });

  // Drag-to-pan in 100% mode
  if (viewport) {
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let startLeft = 0;
    let startTop = 0;

    viewport.addEventListener('pointerdown', (e) => {
      if (!actualSize || e.pointerType === 'touch') return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      startLeft = viewport.scrollLeft;
      startTop = viewport.scrollTop;
      dialog.classList.add('is-dragging');
      viewport.setPointerCapture(e.pointerId);
    });

    viewport.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      viewport.scrollLeft = startLeft - (e.clientX - startX);
      viewport.scrollTop = startTop - (e.clientY - startY);
    });

    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      dialog.classList.remove('is-dragging');
    };
    viewport.addEventListener('pointerup', endDrag);
    viewport.addEventListener('pointercancel', endDrag);
  }
}

/* --------------------------------------------------------------------------
   6. Copy BibTeX with Graceful Non-Secure / Fallback Selection
   -------------------------------------------------------------------------- */
function initCopy() {
  const btn = document.getElementById('copy-bibtex');
  const iconUse = document.getElementById('copy-bibtex-icon');
  const labelEl = document.getElementById('copy-bibtex-label');
  const codeEl = document.getElementById('bibtex-code');

  if (!btn || !codeEl) return;

  let resetTimer = 0;

  const resetBtn = () => {
    btn.classList.remove('is-copied', 'is-fallback');
    setIcon(iconUse, 'i-copy');
    if (labelEl) labelEl.textContent = 'Copy BibTeX';
  };

  const selectFallback = () => {
    try {
      const range = document.createRange();
      range.selectNodeContents(codeEl);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } catch (err) {
      console.warn('[copy] Selection API failed:', err.message);
    }
    btn.classList.remove('is-copied');
    btn.classList.add('is-fallback');
    setIcon(iconUse, 'i-copy');
    if (labelEl) labelEl.textContent = 'Press \u2318C / Ctrl+C';
    announce('BibTeX selected. Press Command C or Control C to copy.');
    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(resetBtn, 3000);
  };

  btn.addEventListener('click', async () => {
    const text = (codeEl.textContent || '').trim();
    clearTimeout(resetTimer);

    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(text);
        btn.classList.remove('is-fallback');
        btn.classList.add('is-copied');
        setIcon(iconUse, 'i-check');
        if (labelEl) labelEl.textContent = 'Copied';
        announce('BibTeX copied to clipboard.');
        resetTimer = window.setTimeout(resetBtn, 2000);
        return;
      } catch (err) {
        console.warn('[copy] Clipboard API rejected, falling back to selection:', err.message);
      }
    }

    selectFallback();
  });
}

/* --------------------------------------------------------------------------
   7. Join Us Modal Dialog + Copy Email
   -------------------------------------------------------------------------- */
function initJoinModal() {
  const dialog = document.getElementById('join-dialog');
  const triggers = Array.from(document.querySelectorAll('[data-open-join]'));
  const copyBtn = document.getElementById('copy-join-email');
  const copyIcon = document.getElementById('copy-join-email-icon');
  const copyLabel = document.getElementById('copy-join-email-label');
  const emailCode = document.getElementById('join-email-text');

  if (!dialog || typeof dialog.showModal !== 'function') return;

  const openModal = () => {
    if (!dialog.open) {
      dialog.showModal();
    }
  };

  for (const trigger of triggers) {
    trigger.addEventListener('click', openModal);
  }

  // Safari fallback for closedby="any" light dismiss
  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', (e) => {
      pressedOutside = isOutside(e);
    });
    dialog.addEventListener('pointerup', (e) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    });
  }

  dialog.addEventListener('close', () => {
    dialog.returnValue = '';
  });

  if (window.location.hash === '#join') {
    openModal();
  }

  // Copy email button inside modal
  if (!copyBtn || !emailCode) return;
  let resetTimer = 0;

  const resetBtn = () => {
    copyBtn.classList.remove('is-copied', 'is-fallback');
    setIcon(copyIcon, 'i-copy');
    if (copyLabel) copyLabel.textContent = 'Copy email';
  };

  const selectFallback = () => {
    try {
      const range = document.createRange();
      range.selectNodeContents(emailCode);
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(range);
      }
    } catch (err) {
      console.warn('[join-copy] Selection API failed:', err.message);
    }
    copyBtn.classList.remove('is-copied');
    copyBtn.classList.add('is-fallback');
    setIcon(copyIcon, 'i-copy');
    if (copyLabel) copyLabel.textContent = 'Press \u2318C / Ctrl+C';
    announce('Email selected. Press Command C or Control C to copy.');
    clearTimeout(resetTimer);
    resetTimer = window.setTimeout(resetBtn, 3000);
  };

  copyBtn.addEventListener('click', async () => {
    const email = (emailCode.textContent || '').trim();
    clearTimeout(resetTimer);
    if (navigator.clipboard && window.isSecureContext && typeof navigator.clipboard.writeText === 'function') {
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.classList.remove('is-fallback');
        copyBtn.classList.add('is-copied');
        setIcon(copyIcon, 'i-check');
        if (copyLabel) copyLabel.textContent = 'Copied';
        announce('Email address copied to clipboard.');
        resetTimer = window.setTimeout(resetBtn, 2000);
        return;
      } catch (err) {
        console.warn('[join-copy] Clipboard API rejected, falling back:', err.message);
      }
    }
    selectFallback();
  });
}

/* --------------------------------------------------------------------------
   8. Data Feature Flags
   -------------------------------------------------------------------------- */
function applyDataFlags() {
  const root = document.documentElement;
  if (!root.hasAttribute('data-show-success')) {
    root.setAttribute('data-show-success', 'true');
  }
}

/* --------------------------------------------------------------------------
   Bootstrap (Isolated per module so one failure never degrades the page)
   -------------------------------------------------------------------------- */
function safeInit(name, fn) {
  try {
    return fn();
  } catch (err) {
    console.error(`[${name}] init failed:`, err);
    return null;
  }
}

safeInit('flags', applyDataFlags);
safeInit('nav', initNav);
const teaserCtrl = safeInit('teaser', initTeaser);
const theaterCtrl = safeInit('theater', initTheater);
safeInit('stage-rail', initStageRail);
safeInit('lightbox', initLightbox);
safeInit('copy', initCopy);
safeInit('join-modal', initJoinModal);

reducedMotionQuery.addEventListener('change', (e) => {
  prefs.reducedMotion = e.matches;
  if (teaserCtrl) teaserCtrl.onPrefsChange();
  if (theaterCtrl) theaterCtrl.onPrefsChange();
});
