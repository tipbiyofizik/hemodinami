/**
 * HemodynIQ v4.0 — Focused Cardiovascular Biophysical Simulator Controller
 * Integrates:
 *  - 9 Biophysical Modules (including Integrated Systemic Vascular Tree)
 *  - Dark & Light (Classroom Projector) Themes
 *  - Web Audio Stethoscope Synthesizer (Murmurs, Bruits, Korotkoff, S1–S2)
 *  - Pause/Play Freeze Frame + Keyboard Shortcuts (1–9, Space, R)
 *  - Live Equation Variable Highlighting + Dynamic Physiological Insight Banner
 *  - Persistent Quiz Progress (localStorage) with Sidebar Completion Checkmarks
 */

import { MODULES_CONFIG } from './data/modulesConfig.js';
import { CLINICAL_QUIZZES } from './data/clinicalQuizzes.js';
import { MODULES_CONFIG_TR, CLINICAL_QUIZZES_TR, UI_STRINGS, generateLiveInsight } from './data/i18n_tr.js';
import { getPracticalConfig } from './config/practicalConfig.js';
import { PracticalProgressTracker, formatDuration } from './engine/progressTracker.js';
import { solveModule } from './engine/physicsModels.js';
import { StethoscopeAudioEngine } from './engine/stethoscopeAudio.js';
import { HemodynamicCanvasSimulator } from './renderers/canvasSimulators.js';
import { ScientificChartRenderer } from './renderers/chartRenderer.js';

class HemodynIQApp {
  constructor() {
    this.lang = this.safeGetStorage('hemodyniq_lang', 'tr') === 'en' ? 'en' : 'tr';
    this.theme = this.safeGetStorage('hemodyniq_theme', 'dark') === 'light' ? 'light' : 'dark';
    this.activeModuleId = MODULES_CONFIG[0].id;
    this.activeTab = 'sim';
    this.showChart = false;
    this.isPaused = false;
    this.compareMode = true;
    this.activePresetId = 'normal';
    this.quizIndexByModule = {};
    this.reopenReportAfterStudentSave = false;

    this.practicalConfig = getPracticalConfig();
    this.serverReportStatus = { serverAvailable: false, localArchiveEnabled: false };
    this.tracker = new PracticalProgressTracker(MODULES_CONFIG.map((m) => m.id));

    this.moduleParams = {};
    MODULES_CONFIG.forEach((mod) => {
      this.moduleParams[mod.id] = { ...mod.baselineParams };
      this.quizIndexByModule[mod.id] = 0;
    });

    // Load persistent quiz progress
    this.quizAnswers = this.loadQuizAnswers();

    // Shared lab PC lifecycle:
    // If previous student already submitted their report, auto-reset cleanly for the next student.
    if (this.tracker.isSubmitted()) {
      this.tracker.resetSession();
      this.quizAnswers = {};
      this.saveQuizAnswers();
    }

    this.audioEngine = new StethoscopeAudioEngine();

    this.initDOM();
    this.applyTheme(this.theme);
    this.bindEvents();
    this.applyStaticTranslations();
    this.selectModule(this.activeModuleId, true);
    this.startAnimationLoop();
    this.startPracticalTimeTracker();
    this.probeServerReportStatus();

    // Every launch requires student identification:
    // - If an unfinished (unsubmitted) session exists, let student resume OR reset for a new student.
    // - Otherwise, prompt fresh student sign-in before starting.
    if (this.tracker.hasStudentIdentity()) {
      this.openStudentModal('resumeOrReset');
    } else {
      this.openStudentModal('fresh');
    }
  }

  safeGetStorage(key, fallback) {
    try {
      return localStorage.getItem(key) || fallback;
    } catch (_) {
      return fallback;
    }
  }

  safeSetStorage(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (_) {}
  }

  loadQuizAnswers() {
    try {
      const raw = localStorage.getItem('hemodyniq_quiz_answers');
      return raw ? JSON.parse(raw) : {};
    } catch (_) {
      return {};
    }
  }

  saveQuizAnswers() {
    this.safeSetStorage('hemodyniq_quiz_answers', JSON.stringify(this.quizAnswers));
  }

  get isTr() {
    return this.lang === 'tr';
  }

  get ui() {
    return UI_STRINGS[this.lang] || UI_STRINGS.tr;
  }

  getModulesList() {
    return this.isTr ? MODULES_CONFIG_TR : MODULES_CONFIG;
  }

  getQuizzesMap() {
    return this.isTr ? CLINICAL_QUIZZES_TR : CLINICAL_QUIZZES;
  }

  initDOM() {
    this.medYearPillEl = document.getElementById('medYearPill');
    this.sidebarHeadingEl = document.getElementById('sidebarHeading');
    this.visualizerHeaderEl = document.getElementById('visualizerHeader');
    this.parametersHeaderEl = document.getElementById('parametersHeader');
    this.pearlsHeaderEl = document.getElementById('pearlsHeader');
    this.quizzesHeaderEl = document.getElementById('quizzesHeader');
    this.drawerTitleEl = document.getElementById('drawerTitle');

    this.themeToggleBtn = document.getElementById('themeToggleBtn');
    this.stethoscopeBtn = document.getElementById('stethoscopeBtn');
    this.pauseToggleBtn = document.getElementById('pauseToggleBtn');
    this.toggleChartBtn = document.getElementById('toggleChartBtn');
    this.chartCollapsibleEl = document.getElementById('chartCollapsible');
    this.resetQuizBtn = document.getElementById('resetQuizBtn');

    this.tabBtnSim = document.getElementById('tabBtnSim');
    this.tabBtnNotes = document.getElementById('tabBtnNotes');
    this.tabBtnQuiz = document.getElementById('tabBtnQuiz');
    this.viewSimEl = document.getElementById('viewSim');
    this.viewNotesEl = document.getElementById('viewNotes');
    this.viewQuizEl = document.getElementById('viewQuiz');

    this.navListEl = document.getElementById('moduleNavList');
    this.moduleTitleEl = document.getElementById('moduleTitle');
    this.moduleSubtitleEl = document.getElementById('moduleSubtitle');
    this.equationContainerEl = document.getElementById('equationContainer');
    this.presetsContainerEl = document.getElementById('presetsContainer');
    this.clinicalNoteTextEl = document.getElementById('clinicalNoteText');
    this.controlsContainerEl = document.getElementById('controlsContainer');
    this.geometryToggleRowEl = document.getElementById('geometryToggleRow');
    this.kpiGridEl = document.getElementById('kpiGrid');
    this.chartTitleEl = document.getElementById('chartTitle');
    this.pearlsListEl = document.getElementById('pearlsList');
    this.quizContainerEl = document.getElementById('quizContainer');
    this.quizScoreBadgeEl = document.getElementById('quizScoreBadge');
    this.compareToggleBtn = document.getElementById('compareToggleBtn');
    this.resetBaselineBtn = document.getElementById('resetBaselineBtn');
    this.formulaDrawerBtn = document.getElementById('formulaDrawerBtn');
    this.closeDrawerBtn = document.getElementById('closeDrawerBtn');
    this.formulaDrawerEl = document.getElementById('formulaDrawer');
    this.formulaReferenceContentEl = document.getElementById('formulaReferenceContent');
    this.langBtns = document.querySelectorAll('.lang-btn');

    // Practical Progress & Report Modal DOM
    this.studentProfileBtn = document.getElementById('studentProfileBtn');
    this.studentPillTextEl = document.getElementById('studentPillText');
    this.headerProgressBadgeEl = document.getElementById('headerProgressBadge');
    this.openReportBtn = document.getElementById('openReportBtn');
    this.sidebarProgressLabelEl = document.getElementById('sidebarProgressLabel');
    this.sidebarProgressPctEl = document.getElementById('sidebarProgressPct');
    this.sidebarProgressFillEl = document.getElementById('sidebarProgressFill');

    this.studentModalEl = document.getElementById('studentModal');
    this.studentModalBadgeEl = document.getElementById('studentModalBadge');
    this.studentModalTitleEl = document.getElementById('studentModalTitle');
    this.studentModalDescEl = document.getElementById('studentModalDesc');
    this.resumeSessionBoxEl = document.getElementById('resumeSessionBox');
    this.resumeSessionTitleEl = document.getElementById('resumeSessionTitle');
    this.resumeSessionMetaEl = document.getElementById('resumeSessionMeta');
    this.resumeSessionBtn = document.getElementById('resumeSessionBtn');
    this.startNewStudentBtn = document.getElementById('startNewStudentBtn');
    this.studentOnboardingFormEl = document.getElementById('studentOnboardingForm');
    this.lblStudentNameEl = document.getElementById('lblStudentName');
    this.lblStudentIdEl = document.getElementById('lblStudentId');
    this.lblStudentGroupEl = document.getElementById('lblStudentGroup');
    this.lblStudentEmailEl = document.getElementById('lblStudentEmail');
    this.inputStudentNameEl = document.getElementById('inputStudentName');
    this.inputStudentIdEl = document.getElementById('inputStudentId');
    this.inputStudentGroupEl = document.getElementById('inputStudentGroup');
    this.inputStudentEmailEl = document.getElementById('inputStudentEmail');
    this.closeStudentModalBtn = document.getElementById('closeStudentModalBtn');
    this.saveStudentBtn = document.getElementById('saveStudentBtn');

    this.reportModalEl = document.getElementById('reportModal');
    this.reportCourseBadgeEl = document.getElementById('reportCourseBadge');
    this.reportModalTitleEl = document.getElementById('reportModalTitle');
    this.editStudentFromReportBtn = document.getElementById('editStudentFromReportBtn');
    this.closeReportModalBtn = document.getElementById('closeReportModalBtn');
    this.reportIdentityStripEl = document.getElementById('reportIdentityStrip');
    this.reportKpiGridEl = document.getElementById('reportKpiGrid');
    this.reportModulesHeadingEl = document.getElementById('reportModulesHeading');
    this.reportModulesTableEl = document.getElementById('reportModulesTable');
    this.reportQuizDetailsSummaryEl = document.getElementById('reportQuizDetailsSummary');
    this.reportQuizTableEl = document.getElementById('reportQuizTable');
    this.reportReflectionLabelEl = document.getElementById('reportReflectionLabel');
    this.reflectionTextareaEl = document.getElementById('reflectionTextarea');
    this.reportSendHeadingEl = document.getElementById('reportSendHeading');
    this.lblInstructorEmailEl = document.getElementById('lblInstructorEmail');
    this.inputInstructorEmailEl = document.getElementById('inputInstructorEmail');
    this.sendReportEmailBtn = document.getElementById('sendReportEmailBtn');
    this.reportSubmitStatusEl = document.getElementById('reportSubmitStatus');
    this.printReportBtn = document.getElementById('printReportBtn');
    this.copyReportBtn = document.getElementById('copyReportBtn');
    this.downloadJsonBtn = document.getElementById('downloadJsonBtn');
    this.mailtoFallbackBtn = document.getElementById('mailtoFallbackBtn');
    this.newSessionBtn = document.getElementById('newSessionBtn');

    this.canvasSim = new HemodynamicCanvasSimulator(document.getElementById('hemodynamicCanvas'));
    this.chartRenderer = new ScientificChartRenderer(document.getElementById('scientificChartCanvas'));
  }

  bindEvents() {
    // Language Switcher
    const langSwitcherEl = document.getElementById('langSwitcher');
    if (langSwitcherEl) {
      langSwitcherEl.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-lang]');
        if (!btn) return;
        const nextLang = btn.dataset.lang;
        if (nextLang && nextLang !== this.lang) {
          this.setLanguage(nextLang);
        }
      });
    }

    // Light / Dark Classroom Projector Theme Switcher
    this.themeToggleBtn.addEventListener('click', () => {
      const next = this.theme === 'dark' ? 'light' : 'dark';
      this.applyTheme(next);
      this.updateSimulationView();
    });

    // Web Audio Stethoscope Toggle
    this.stethoscopeBtn.addEventListener('click', () => {
      const playing = this.audioEngine.toggle();
      this.updateStethoscopeButtonUI(playing);
      if (playing) {
        this.tracker.recordStethoscopeUsed(this.activeModuleId);
        this.refreshProgressIndicators();
      }
    });

    // Pause / Play Animation Freeze Frame
    this.pauseToggleBtn.addEventListener('click', () => {
      this.togglePause();
    });

    // Sub-view Tabs
    [this.tabBtnSim, this.tabBtnNotes, this.tabBtnQuiz].forEach((btn) => {
      btn.addEventListener('click', () => {
        this.switchTab(btn.dataset.tab);
      });
    });

    // Chart Toggle
    this.toggleChartBtn.addEventListener('click', () => {
      const nextVis = !this.showChart;
      this.setChartVisibility(nextVis);
      if (nextVis) {
        this.tracker.recordChartViewed(this.activeModuleId);
        this.refreshProgressIndicators();
      }
    });

    // Baseline Comparison Toggle
    this.compareToggleBtn.addEventListener('click', () => {
      this.compareMode = !this.compareMode;
      this.compareToggleBtn.classList.toggle('active', this.compareMode);
      this.compareToggleBtn.setAttribute('aria-pressed', String(this.compareMode));
      this.updateSimulationView();
    });

    // Reset Module Parameters
    this.resetBaselineBtn.addEventListener('click', () => {
      this.resetCurrentModule();
    });

    // Reset Saved Quiz Progress
    this.resetQuizBtn.addEventListener('click', () => {
      this.quizAnswers = {};
      this.saveQuizAnswers();
      this.tracker.resetQuizAttemptsOnly();
      this.renderSidebarNav();
      this.refreshProgressIndicators();
      this.renderQuizzes(this.getActiveModule());
    });

    // Formula Drawer
    this.formulaDrawerBtn.addEventListener('click', () => {
      this.formulaDrawerEl.classList.remove('hidden');
    });
    this.closeDrawerBtn.addEventListener('click', () => {
      this.formulaDrawerEl.classList.add('hidden');
    });
    this.formulaDrawerEl.addEventListener('click', (e) => {
      if (e.target === this.formulaDrawerEl) {
        this.formulaDrawerEl.classList.add('hidden');
      }
    });

    // Student Identity & Practical Report Modals
    this.studentProfileBtn.addEventListener('click', () => {
      this.openStudentModal(this.tracker.hasStudentIdentity() ? 'edit' : 'fresh');
    });
    this.openReportBtn.addEventListener('click', () => {
      this.openReportModal();
    });
    this.closeStudentModalBtn.addEventListener('click', () => {
      if (this.canDismissStudentModal()) this.closeStudentModal();
    });
    this.resumeSessionBtn.addEventListener('click', () => {
      this.studentModalMode = 'edit';
      this.closeStudentModal();
      this.refreshProgressIndicators();
    });
    this.startNewStudentBtn.addEventListener('click', () => {
      this.resetAllStudentProgress();
      this.openStudentModal('fresh');
    });
    this.studentModalEl.addEventListener('click', (e) => {
      if (e.target === this.studentModalEl && this.canDismissStudentModal()) {
        this.closeStudentModal();
      }
    });
    this.studentOnboardingFormEl.addEventListener('submit', (e) => {
      e.preventDefault();
      this.tracker.setStudentInfo({
        fullName: this.inputStudentNameEl.value,
        studentId: this.inputStudentIdEl.value,
        group: this.inputStudentGroupEl.value,
        email: this.inputStudentEmailEl.value
      });
      this.tracker.recordModuleVisit(this.activeModuleId);
      this.studentModalMode = 'edit';
      this.closeStudentModal();
      this.renderSidebarNav();
      this.refreshProgressIndicators();
      if (this.reopenReportAfterStudentSave) {
        this.reopenReportAfterStudentSave = false;
        this.openReportModal();
      }
    });

    this.closeReportModalBtn.addEventListener('click', () => {
      this.closeReportModal();
    });
    this.reportModalEl.addEventListener('click', (e) => {
      if (e.target === this.reportModalEl) this.closeReportModal();
    });
    this.editStudentFromReportBtn.addEventListener('click', () => {
      this.closeReportModal();
      this.openStudentModal('edit', true);
    });
    this.reflectionTextareaEl.addEventListener('input', (e) => {
      this.tracker.setReflectionNote(e.target.value);
    });
    this.inputInstructorEmailEl.addEventListener('input', (e) => {
      this.tracker.setInstructorEmailOverride(e.target.value);
    });
    this.sendReportEmailBtn.addEventListener('click', () => {
      this.submitReportAutomatically();
    });
    this.printReportBtn.addEventListener('click', () => {
      this.openPrintableReportWindow();
    });
    this.copyReportBtn.addEventListener('click', () => {
      this.copyPlainTextReport();
    });
    this.downloadJsonBtn.addEventListener('click', () => {
      this.downloadJsonReport();
    });
    this.mailtoFallbackBtn.addEventListener('click', () => {
      this.openMailtoFallback();
    });
    this.newSessionBtn.addEventListener('click', () => {
      if (!window.confirm(this.ui.confirmNewSession)) return;
      this.startFreshStudentSession();
    });

    // Keyboard Shortcuts: 1–9 switch module, Space pause/play, R reset, Escape close drawer/modals
    window.addEventListener('keydown', (e) => {
      const tag = (e.target && e.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA') {
        if (e.key === 'Escape') {
          if (this.canDismissStudentModal()) this.closeStudentModal();
          this.closeReportModal();
        }
        return;
      }

      if (e.key === 'Escape') {
        this.formulaDrawerEl.classList.add('hidden');
        if (this.canDismissStudentModal()) this.closeStudentModal();
        this.closeReportModal();
        return;
      }
      if (!this.studentModalEl.classList.contains('hidden') || !this.reportModalEl.classList.contains('hidden')) {
        return;
      }
      if (e.key >= '1' && e.key <= '9') {
        const idx = parseInt(e.key, 10) - 1;
        const list = this.getModulesList();
        if (list[idx]) this.selectModule(list[idx].id, true);
      } else if (e.code === 'Space' && this.activeTab === 'sim') {
        e.preventDefault();
        this.togglePause();
      } else if ((e.key === 'r' || e.key === 'R') && !e.ctrlKey && !e.metaKey) {
        this.resetCurrentModule();
      }
    });

    window.addEventListener('resize', () => {
      this.updateSimulationView();
    });
  }

  applyTheme(theme) {
    this.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    this.safeSetStorage('hemodyniq_theme', theme);
    this.themeToggleBtn.textContent = theme === 'dark' ? this.ui.themeLight : this.ui.themeDark;
  }

  togglePause() {
    this.isPaused = !this.isPaused;
    this.pauseToggleBtn.classList.toggle('active', this.isPaused);
    this.pauseToggleBtn.textContent = this.isPaused ? this.ui.playBtn : this.ui.pauseBtn;
    if (this.isPaused && this.audioEngine.isPlaying) {
      this.audioEngine.stop();
      this.updateStethoscopeButtonUI(false);
    }
  }

  updateStethoscopeButtonUI(isPlaying) {
    this.stethoscopeBtn.classList.toggle('audio-live', isPlaying);
    this.stethoscopeBtn.textContent = isPlaying ? this.ui.stethOn : this.ui.stethOff;
  }

  setChartVisibility(visible) {
    this.showChart = visible;
    this.chartCollapsibleEl.classList.toggle('hidden', !visible);
    this.toggleChartBtn.classList.toggle('active', visible);
    this.toggleChartBtn.textContent = visible ? this.ui.hideChart : this.ui.showChart;
    if (visible) {
      this.updateSimulationView();
    }
  }

  resetCurrentModule() {
    const mod = this.getActiveModule();
    this.moduleParams[mod.id] = { ...mod.baselineParams };
    this.activePresetId = mod.presets[0].id;
    this.renderControls(mod);
    this.renderPresets(mod);
    this.updateSimulationView();
  }

  switchTab(tabId) {
    this.activeTab = tabId;
    this.tabBtnSim.classList.toggle('active', tabId === 'sim');
    this.tabBtnNotes.classList.toggle('active', tabId === 'notes');
    this.tabBtnQuiz.classList.toggle('active', tabId === 'quiz');

    this.viewSimEl.classList.toggle('hidden', tabId !== 'sim');
    this.viewNotesEl.classList.toggle('hidden', tabId !== 'notes');
    this.viewQuizEl.classList.toggle('hidden', tabId !== 'quiz');

    if (tabId !== 'sim' && this.audioEngine.isPlaying) {
      this.audioEngine.stop();
      this.updateStethoscopeButtonUI(false);
    }
    this.tracker.recordTabViewed(this.activeModuleId, tabId);
    if (tabId === 'sim') {
      this.updateSimulationView();
    }
  }

  setLanguage(lang) {
    this.lang = lang === 'en' ? 'en' : 'tr';
    this.safeSetStorage('hemodyniq_lang', this.lang);
    document.documentElement.lang = this.lang;
    document.title = this.isTr
      ? 'HemodynIQ — Kardiyovasküler Akışkanlar Dinamiği (Tıp Dönem 2)'
      : 'HemodynIQ — Cardiovascular Fluid Dynamics (Med Year 2)';

    this.applyStaticTranslations();
    this.selectModule(this.activeModuleId, false);
  }

  applyStaticTranslations() {
    const t = this.ui;
    this.langBtns.forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.lang === this.lang);
    });

    this.medYearPillEl.textContent = t.medYearPill;
    this.themeToggleBtn.textContent = this.theme === 'dark' ? t.themeLight : t.themeDark;
    this.formulaDrawerBtn.textContent = t.formulaBtn;
    this.sidebarHeadingEl.textContent = t.sidebarHeading;
    this.tabBtnSim.textContent = t.tabSim;
    this.tabBtnNotes.textContent = t.tabNotes;
    this.visualizerHeaderEl.textContent = t.visualizerHeader;
    this.pauseToggleBtn.textContent = this.isPaused ? t.playBtn : t.pauseBtn;
    this.toggleChartBtn.textContent = this.showChart ? t.hideChart : t.showChart;
    this.updateStethoscopeButtonUI(this.audioEngine.isPlaying);
    this.parametersHeaderEl.textContent = t.parametersHeader;
    this.compareToggleBtn.textContent = t.compareBtn;
    this.resetBaselineBtn.textContent = t.resetBtn;
    this.pearlsHeaderEl.textContent = t.pearlsHeader;
    this.quizzesHeaderEl.textContent = t.quizzesHeader;
    this.resetQuizBtn.textContent = t.resetQuizBtn;
    this.drawerTitleEl.textContent = t.drawerTitle;
    this.closeDrawerBtn.textContent = t.closeBtn;

    // Practical Report & Onboarding Modal Static Translations
    this.openReportBtn.textContent = t.reportBtn;
    this.sidebarProgressLabelEl.textContent = t.sidebarProgressLabel;
    this.studentModalBadgeEl.textContent = t.studentModalBadge;
    this.studentModalTitleEl.textContent = t.studentModalTitle;
    this.studentModalDescEl.textContent = t.studentModalDesc;
    this.resumeSessionTitleEl.textContent = t.resumeSessionTitle;
    this.resumeSessionBtn.textContent = t.resumeSessionBtn;
    this.startNewStudentBtn.textContent = t.startNewStudentBtn;
    this.lblStudentNameEl.textContent = t.lblStudentName;
    this.lblStudentIdEl.textContent = t.lblStudentId;
    this.lblStudentGroupEl.textContent = t.lblStudentGroup;
    this.lblStudentEmailEl.textContent = t.lblStudentEmail;
    this.saveStudentBtn.textContent = this.tracker.hasStudentIdentity() ? t.updateStudentBtn : t.saveStudentBtn;

    this.reportCourseBadgeEl.textContent = this.isTr
      ? this.practicalConfig.courseNameTr
      : this.practicalConfig.courseNameEn;
    this.reportModalTitleEl.textContent = t.reportModalTitle;
    this.editStudentFromReportBtn.textContent = t.editStudentBtn;
    this.closeReportModalBtn.textContent = t.closeBtn;
    this.reportModulesHeadingEl.textContent = t.reportModulesHeading;
    this.reportReflectionLabelEl.textContent = t.reportReflectionLabel;
    this.reflectionTextareaEl.placeholder = t.reportReflectionPlaceholder;
    this.reportSendHeadingEl.textContent = t.reportSendHeading;
    this.lblInstructorEmailEl.textContent = t.lblInstructorEmail;
    this.sendReportEmailBtn.textContent = t.sendEmailBtn;
    this.printReportBtn.textContent = t.printReportBtn;
    this.copyReportBtn.textContent = t.copyReportBtn;
    this.downloadJsonBtn.textContent = t.downloadJsonBtn;
    this.mailtoFallbackBtn.textContent = t.mailtoFallbackBtn;
    this.newSessionBtn.textContent = t.newSessionBtn;

    this.renderSidebarNav();
    this.refreshProgressIndicators();
    this.renderFormulaReferenceDrawer();
    this.updateQuizScoreBadge();
    if (!this.reportModalEl.classList.contains('hidden')) {
      this.renderReportModalContent();
    }
  }

  getActiveModule() {
    const list = this.getModulesList();
    return list.find((m) => m.id === this.activeModuleId) || list[0];
  }

  isModuleQuizCompleted(moduleId) {
    const qs = this.getQuizzesMap()[moduleId] || [];
    if (!qs.length) return false;
    return qs.every((q) => this.quizAnswers[q.id] === q.correctIndex);
  }

  renderSidebarNav() {
    const list = this.getModulesList();
    const summary = this.tracker.computeSummary(list, this.getQuizzesMap(), this.practicalConfig.completionCriteria);
    const byId = new Map(summary.moduleBreakdown.map((m) => [m.id, m]));

    this.navListEl.innerHTML = '';
    list.forEach((mod) => {
      const mStat = byId.get(mod.id);
      const isComplete = mStat && mStat.status === 'completed';
      const isInProgress = mStat && mStat.status === 'in_progress';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `nav-item ${mod.id === this.activeModuleId ? 'active' : ''}`;
      btn.dataset.moduleId = mod.id;
      if (mStat) {
        btn.title = `${mod.shortTitle} · %${mStat.progressPct} · ${formatDuration(mStat.activeSeconds, this.lang)}`;
      }
      const statusHtml = isComplete
        ? `<span class="nav-check" title="${this.ui.statusCompleted}">✓</span>`
        : isInProgress
        ? `<span class="nav-status-dot" title="${this.ui.statusInProgress}"></span>`
        : '';

      btn.innerHTML = `
        <span class="nav-num">${mod.number}</span>
        <span>${mod.shortTitle}</span>
        ${statusHtml}
      `;
      btn.addEventListener('click', () => this.selectModule(mod.id, true));
      this.navListEl.appendChild(btn);
    });
  }

  selectModule(moduleId, resetViewDefaults = true) {
    // Stop stethoscope audio cleanly when switching modules
    if (this.audioEngine.isPlaying && moduleId !== this.activeModuleId) {
      this.audioEngine.stop();
      this.updateStethoscopeButtonUI(false);
    }

    this.activeModuleId = moduleId;
    const mod = this.getActiveModule();
    const quizzes = this.getQuizzesMap()[mod.id] || [];

    this.tracker.recordModuleVisit(mod.id);
    if (mod.autoShowChart) {
      this.tracker.recordChartViewed(mod.id);
    }

    this.tabBtnQuiz.textContent = this.ui.tabQuiz(quizzes.length);
    this.stethoscopeBtn.classList.toggle('hidden', !mod.hasStethoscope);

    if (resetViewDefaults) {
      // Auto-open chart on Windkessel & Systemic Vascular Tree where graph is essential
      this.setChartVisibility(Boolean(mod.autoShowChart));

      const matched = mod.presets.find((p) =>
        Object.keys(p.params).every((k) => this.moduleParams[mod.id][k] === p.params[k])
      );
      this.activePresetId = matched ? matched.id : 'custom';
    }

    this.renderSidebarNav();
    this.refreshProgressIndicators();

    this.moduleTitleEl.textContent = mod.title;
    this.moduleSubtitleEl.textContent = mod.subtitle;
    this.equationContainerEl.innerHTML = mod.equationHtml;
    this.chartTitleEl.textContent = mod.chartConfig.title;

    this.renderPresets(mod);
    this.renderControls(mod);
    this.renderPearls(mod);
    this.renderQuizzes(mod);
    this.updateSimulationView();
  }

  renderPresets(mod) {
    this.presetsContainerEl.innerHTML = '';
    mod.presets.forEach((preset) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `preset-chip ${preset.id === this.activePresetId ? 'active' : ''}`;
      btn.textContent = preset.name;
      btn.addEventListener('click', () => {
        this.applyPreset(mod, preset);
      });
      this.presetsContainerEl.appendChild(btn);
    });
  }

  applyPreset(mod, preset) {
    this.activePresetId = preset.id;
    this.moduleParams[mod.id] = { ...mod.baselineParams, ...preset.params };
    this.tracker.recordPresetExplored(mod.id, preset.id);
    this.renderPresets(mod);
    this.renderControls(mod);
    this.renderSidebarNav();
    this.refreshProgressIndicators();
    this.updateSimulationView();
  }

  highlightEquationVar(varKey, active) {
    if (!varKey) return;
    this.equationContainerEl.querySelectorAll(`[data-var="${varKey}"]`).forEach((el) => {
      el.classList.toggle('eq-pulse', active);
    });
  }

  renderControls(mod) {
    const params = this.moduleParams[mod.id];
    const t = this.ui;

    if (mod.id === 'laplace') {
      this.geometryToggleRowEl.classList.remove('hidden');
      this.geometryToggleRowEl.innerHTML = `
        <div class="geom-toggle-row">
          <button type="button" class="geom-btn ${params.geometry === 'cylinder' ? 'active' : ''}" data-geom="cylinder">${t.geomCylinder}</button>
          <button type="button" class="geom-btn ${params.geometry === 'sphere' ? 'active' : ''}" data-geom="sphere">${t.geomSphere}</button>
        </div>
        <div class="geom-toggle-row">
          <button type="button" class="geom-btn ${params.scaleMode !== 'micro' ? 'active' : ''}" data-scale="macro">${t.scaleMacro}</button>
          <button type="button" class="geom-btn ${params.scaleMode === 'micro' ? 'active' : ''}" data-scale="micro">${t.scaleMicro}</button>
        </div>
      `;
      this.geometryToggleRowEl.querySelectorAll('[data-geom]').forEach((btn) => {
        btn.addEventListener('click', () => {
          this.moduleParams.laplace.geometry = btn.dataset.geom;
          this.activePresetId = 'custom';
          this.renderPresets(mod);
          this.renderControls(mod);
          this.updateSimulationView();
        });
      });
      this.geometryToggleRowEl.querySelectorAll('[data-scale]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const nextScale = btn.dataset.scale;
          this.moduleParams.laplace.scaleMode = nextScale;
          if (nextScale === 'micro') {
            this.moduleParams.laplace.geometry = 'cylinder';
            this.moduleParams.laplace.radiusMm = 4;
            this.moduleParams.laplace.thicknessMm = 1.0;
            this.moduleParams.laplace.pressureMmHg = 30;
          } else {
            this.moduleParams.laplace.radiusMm = 10;
            this.moduleParams.laplace.thicknessMm = 2.0;
            this.moduleParams.laplace.pressureMmHg = 100;
          }
          this.activePresetId = 'custom';
          this.renderPresets(mod);
          this.renderControls(mod);
          this.updateSimulationView();
        });
      });
    } else {
      this.geometryToggleRowEl.classList.add('hidden');
      this.geometryToggleRowEl.innerHTML = '';
    }

    this.controlsContainerEl.innerHTML = '';
    mod.controls.forEach((ctrl) => {
      const val = params[ctrl.key];
      const displayUnit = mod.id === 'laplace' && params.scaleMode === 'micro' && ctrl.microUnit ? ctrl.microUnit : ctrl.unit;
      const wrapper = document.createElement('div');
      wrapper.className = 'control-card';
      wrapper.title = ctrl.hint || '';

      wrapper.innerHTML = `
        <div class="control-header">
          <label for="slider_${ctrl.key}" class="control-label">${ctrl.label}</label>
          <span class="control-value" id="val_${ctrl.key}">${val} ${displayUnit}</span>
        </div>
        <input
          type="range"
          id="slider_${ctrl.key}"
          class="med-slider"
          min="${ctrl.min}"
          max="${ctrl.max}"
          step="${ctrl.step}"
          value="${val}"
        />
      `;

      const slider = wrapper.querySelector('input');
      const valDisplay = wrapper.querySelector(`#val_${ctrl.key}`);

      // Live Equation Variable Highlighting on hover/drag!
      wrapper.addEventListener('mouseenter', () => this.highlightEquationVar(ctrl.key, true));
      wrapper.addEventListener('mouseleave', () => this.highlightEquationVar(ctrl.key, false));
      slider.addEventListener('focus', () => this.highlightEquationVar(ctrl.key, true));
      slider.addEventListener('blur', () => this.highlightEquationVar(ctrl.key, false));

      slider.addEventListener('input', (e) => {
        const numVal = parseFloat(e.target.value);
        this.moduleParams[mod.id][ctrl.key] = numVal;
        valDisplay.textContent = `${numVal} ${displayUnit}`;
        this.activePresetId = 'custom';
        document.querySelectorAll('.preset-chip').forEach((c) => c.classList.remove('active'));
        this.highlightEquationVar(ctrl.key, true);
        this.updateSimulationView();
      });

      slider.addEventListener('change', () => {
        this.tracker.recordSliderInteraction(mod.id, ctrl.key);
        this.renderSidebarNav();
        this.refreshProgressIndicators();
      });

      this.controlsContainerEl.appendChild(wrapper);
    });
  }

  updateSimulationView() {
    const mod = this.getActiveModule();
    const currentParams = this.moduleParams[mod.id];
    const baselineParams = mod.baselineParams;

    this.activeState = solveModule(mod.id, currentParams, this.lang);
    this.baselineState = solveModule(mod.id, baselineParams, this.lang);

    // Live Clinical Insight Banner (Shows preset clinicalNote if preset active, OR live generated insight if custom!)
    const activePresetObj = mod.presets.find((p) => p.id === this.activePresetId);
    if (activePresetObj) {
      this.clinicalNoteTextEl.textContent = activePresetObj.clinicalNote;
    } else {
      this.clinicalNoteTextEl.textContent = generateLiveInsight(mod.id, this.activeState, this.baselineState, this.lang);
    }

    // Sync real-time acoustic parameters to Web Audio Stethoscope
    this.audioEngine.updateParams({
      moduleId: mod.id,
      hrBpm: this.activeState.heartRateBpm || 72,
      turbulenceIntensity: this.activeState.turbulenceIntensity || 0,
      korotkoffActive: Boolean(this.activeState.korotkoffActive),
      regurgFractionPct: this.activeState.regurgFractionPct || 0
    });

    this.renderKPICards(mod.id, this.activeState, this.baselineState);
    if (this.showChart) {
      this.chartRenderer.render(mod.chartConfig, this.activeState, this.baselineState, this.compareMode, this.lang, this.theme);
    }
  }

  formatDelta(currentVal, baseVal, inverseColor = false) {
    if (!this.compareMode || typeof currentVal !== 'number' || typeof baseVal !== 'number') return '';
    const diff = currentVal - baseVal;
    if (Math.abs(diff) < 0.05) {
      return `<span class="kpi-delta neutral">${this.ui.matchesBaseline}</span>`;
    }
    const absPct = baseVal !== 0 ? Math.abs((diff / baseVal) * 100).toFixed(0) : '0';
    const sign = diff > 0 ? '+' : '−';
    const cls = diff > 0 ? (inverseColor ? 'warn' : 'pos') : (inverseColor ? 'pos' : 'neg');
    return `<span class="kpi-delta ${cls}">${this.ui.vsNormal(sign, absPct)}</span>`;
  }

  renderKPICards(moduleId, s, b) {
    const tr = this.isTr;
    let cards = [];

    switch (moduleId) {
      case 'poiseuille':
        cards = [
          {
            label: tr ? 'Kan Akımı (Q)' : 'Blood Flow (Q)',
            val: `${s.flowMlMin.toFixed(0)} ${tr ? 'mL/dk' : 'mL/min'}`,
            delta: this.formatDelta(s.flowMlMin, b.flowMlMin)
          },
          {
            label: tr ? 'Bağıl Direnç (R)' : 'Relative Resistance (R)',
            val: `${s.relativeResistance.toFixed(2)}×`,
            delta: this.formatDelta(s.relativeResistance, b.relativeResistance, true)
          },
          {
            label: tr ? 'Geçerlilik (Reynolds Re)' : 'Validity (Reynolds Re)',
            val: `Re = ${s.reNumber}`,
            delta: `<span class="kpi-delta ${s.isTurbulentWarning ? 'warn' : 'pos'}">${
              s.isTurbulentWarning ? (tr ? 'Türbülans! (>2000)' : 'Turbulent! (>2000)') : (tr ? 'Laminer (Geçerli)' : 'Laminar (Valid)')
            }</span>`
          }
        ];
        break;

      case 'bernoulli':
        cards = [
          {
            label: tr ? 'Lezyon Jet Hızı (v₂)' : 'Lesion Jet Velocity (v₂)',
            val: `${s.v2CmS.toFixed(0)} ${tr ? 'cm/sn' : 'cm/s'}`,
            delta: this.formatDelta(s.v2CmS, b.v2CmS, true)
          },
          {
            label: tr ? 'Venturi P₂ → Distal P₃' : 'Venturi P₂ → Distal P₃',
            val: `${s.p2MmHg.toFixed(0)} → ${s.pDistalRealMmHg.toFixed(0)} mmHg`,
            delta: `<span class="kpi-delta ${s.expansionLossMmHg > 8 ? 'warn' : 'neutral'}">${
              tr ? `Kalıcı Kayıp: −${s.expansionLossMmHg.toFixed(0)} mmHg` : `Head Loss: −${s.expansionLossMmHg.toFixed(0)} mmHg`
            }</span>`
          },
          {
            label: tr ? 'Eko Doppler Gradiyenti (4v²)' : 'Echo Doppler Gradient (4v²)',
            val: `${s.dopplerGradientMmHg.toFixed(1)} mmHg`,
            delta: `<span class="kpi-delta neutral">${
              s.isStenosis ? (tr ? 'Stenoz Jeti' : 'Stenosis Jet') : s.isAneurysm ? (tr ? 'Anevrizma Kesesi' : 'Aneurysm Sac') : (tr ? 'Sabit Lümen' : 'Uniform Lumen')
            }</span>`
          }
        ];
        break;

      case 'reynolds':
        cards = [
          {
            label: tr ? 'Reynolds Sayısı (Re)' : 'Reynolds Number (Re)',
            val: `${s.reEffective}`,
            delta: this.formatDelta(s.reEffective, b.reEffective, true)
          },
          {
            label: tr ? 'Akım Rejimi' : 'Flow Regime',
            val: s.regimeCode === 'turbulent'
              ? (tr ? 'Türbülan (Üfürüm)' : 'Turbulent (Murmur)')
              : s.regimeCode === 'transitional'
              ? (tr ? 'Geçiş Akımı' : 'Transitional')
              : (tr ? 'Laminer (Sessiz)' : 'Laminar (Silent)'),
            delta: `<span class="kpi-delta ${s.regimeCode === 'laminar' ? 'pos' : 'warn'}">${tr ? 'Eşik: Re > 2000' : 'Threshold: Re > 2000'}</span>`
          },
          {
            label: tr ? 'Pik Jet Hızı' : 'Peak Jet Velocity',
            val: `${s.jetVelocityCmS.toFixed(0)} ${tr ? 'cm/sn' : 'cm/s'}`,
            delta: this.formatDelta(s.jetVelocityCmS, b.jetVelocityCmS, true)
          }
        ];
        break;

      case 'laplace':
        cards = [
          {
            label: tr ? 'Duvar Stresi (σ)' : 'Wall Stress (σ)',
            val: `${s.wallStressKPa.toFixed(1)} kPa`,
            delta: this.formatDelta(s.wallStressKPa, b.wallStressKPa, true)
          },
          {
            label: tr ? 'Duvar Gerilimi (T)' : 'Wall Tension (T)',
            val: s.wallTensionNm < 1 ? `${s.wallTensionNm.toFixed(4)} N/m` : `${s.wallTensionNm.toFixed(1)} N/m`,
            delta: s.scaleMode === 'micro'
              ? `<span class="kpi-delta pos">${tr ? 'Aortun ~1/8.000’i!' : '~1/8,000th of Aorta!'}</span>`
              : this.formatDelta(s.wallTensionNm, b.wallTensionNm, true)
          },
          {
            label: tr ? 'Lümen Çapı (2r)' : 'Lumen Diameter (2r)',
            val: s.diameterDisplay,
            delta: `<span class="kpi-delta ${s.riskLevel === 'critical' ? 'warn' : 'pos'}">${
              s.riskLevel === 'critical' ? (tr ? 'Kritik Rüptür Riski' : 'Critical Risk') : (tr ? 'Güvenli Sınırda' : 'Safe Range')
            }</span>`
          }
        ];
        break;

      case 'pascal':
        cards = [
          {
            label: tr ? 'Beyin Arter Basıncı' : 'Brain Arterial P',
            val: `${s.pArtBrain.toFixed(0)} mmHg`,
            delta: this.formatDelta(s.pArtBrain, b.pArtBrain)
          },
          {
            label: tr ? 'Ayak Venöz Basıncı' : 'Ankle Venous P',
            val: `${s.pVenFoot.toFixed(0)} mmHg`,
            delta: this.formatDelta(s.pVenFoot, b.pVenFoot, true)
          },
          {
            label: tr ? 'Manşon / Brakiyal Durum' : 'BP Cuff / Brachial State',
            val: `${s.cuffPressureMmHg} mmHg`,
            delta: `<span class="kpi-delta ${s.korotkoffActive ? 'warn' : 'neutral'}">${
              s.korotkoffActive ? (tr ? 'Korotkoff Sesleri Aktif!' : 'Korotkoff Sounds Active!') : (tr ? `Kol KB ${s.sbpArm}/${s.dbpArm}` : `Arm BP ${s.sbpArm}/${s.dbpArm}`)
            }</span>`
          }
        ];
        break;

      case 'windkessel':
        cards = [
          {
            label: tr ? 'Kan Basıncı (SKB/DKB)' : 'Blood Pressure (SBP/DBP)',
            val: `${s.sbpMmHg.toFixed(0)}/${s.dbpMmHg.toFixed(0)} mmHg`,
            delta: `<span class="kpi-delta neutral">${tr ? 'OAB' : 'MAP'}: ${s.mapMmHg.toFixed(0)} mmHg</span>`
          },
          {
            label: tr ? 'Nabız Basıncı (NB)' : 'Pulse Pressure (PP)',
            val: `${s.pulsePressureMmHg.toFixed(0)} mmHg`,
            delta: this.formatDelta(s.pulsePressureMmHg, b.pulsePressureMmHg, true)
          },
          {
            label: tr ? 'Net Kalp Debisi' : 'Net Cardiac Output',
            val: `${s.cardiacOutputLMin.toFixed(2)} ${tr ? 'L/dk' : 'L/min'}`,
            delta: this.formatDelta(s.cardiacOutputLMin, b.cardiacOutputLMin)
          }
        ];
        break;

      case 'parallel':
        cards = [
          {
            label: tr ? 'Toplam Direnç (TPR)' : 'Total Resistance (TPR)',
            val: `${s.tprParallel.toFixed(1)} PRU`,
            delta: this.formatDelta(s.tprParallel, b.tprParallel, true)
          },
          {
            label: tr ? 'Toplam Kalp Debisi' : 'Cardiac Output',
            val: `${s.totalCardiacOutputLMin.toFixed(2)} ${tr ? 'L/dk' : 'L/min'}`,
            delta: this.formatDelta(s.totalCardiacOutputLMin, b.totalCardiacOutputLMin)
          },
          {
            label: tr ? 'İskelet Kası Akımı' : 'Skeletal Muscle Flow',
            val: `${s.organFlows.find((o) => o.id === 'muscle').flowMlMin} ${tr ? 'mL/dk' : 'mL/min'}`,
            delta: `<span class="kpi-delta neutral">${tr ? '%' + s.organFlows.find((o) => o.id === 'muscle').pctCO : s.organFlows.find((o) => o.id === 'muscle').pctCO + '%'}</span>`
          }
        ];
        break;

      case 'starling':
        cards = [
          {
            label: tr ? 'Net Filtrasyon Debisi (Jv)' : 'Net Filtration Rate (Jv)',
            val: `${s.jvNetMlMin >= 0 ? '+' : ''}${s.jvNetMlMin} ${tr ? 'mL/dk' : 'mL/min'}`,
            delta: `<span class="kpi-delta ${s.edemaSeverity > 1 ? 'warn' : 'pos'}">${
              s.edemaSeverity > 1 ? (tr ? 'Ödem Gelişiyor!' : 'Edema Developing!') : (tr ? 'Lenfatikler Dengeliyor' : 'Cleared by Lymphatics')
            }</span>`
          },
          {
            label: tr ? 'Arteriyoler → Venüler NFP' : 'Arteriolar → Venular NFP',
            val: `${s.nfpArteriolar >= 0 ? '+' : ''}${s.nfpArteriolar.toFixed(0)} → ${s.nfpVenular >= 0 ? '+' : ''}${s.nfpVenular.toFixed(0)} mmHg`,
            delta: `<span class="kpi-delta neutral">Kf = ${s.kfMlMinMmHg.toFixed(1)}×, σ = ${s.reflectionCoeff.toFixed(2)}</span>`
          },
          {
            label: tr ? 'Mikrodamar Viskozitesi' : 'Microvessel Viscosity',
            val: `${s.fahraeusViscosityCp} cP`,
            delta: `<span class="kpi-delta pos">D = ${s.microvesselDiamUm} μm</span>`
          }
        ];
        break;

      case 'vascular_tree':
        cards = [
          {
            label: tr ? 'Aort OAB / Nabız Basıncı' : 'Aortic MAP / Pulse P',
            val: `${s.mapAorta} mmHg (±${s.ppAorta})`,
            delta: this.formatDelta(s.mapAorta, b.mapAorta, true)
          },
          {
            label: tr ? 'Arteriyol Basınç Düşüşü' : 'Arteriolar ΔP Drop',
            val: `−${s.arteriolarPressureDropMmHg} mmHg`,
            delta: `<span class="kpi-delta neutral">${tr ? 'En dik düşüş bölgesi' : 'Steepest drop site'}</span>`
          },
          {
            label: tr ? 'Hız: Aort → Kapiller' : 'Velocity: Aorta → Cap.',
            val: `${s.aortaVelocityCmS} → ${s.capillaryVelocityCmS} ${tr ? 'cm/sn' : 'cm/s'}`,
            delta: `<span class="kpi-delta pos">${tr ? '1000× Kapiller Yavaşlama' : '1000× Capillary Slowdown'}</span>`
          }
        ];
        break;
    }

    this.kpiGridEl.innerHTML = cards
      .map(
        (c) => `
      <div class="kpi-card">
        <div class="kpi-label">${c.label}</div>
        <div class="kpi-value">${c.val}</div>
        ${c.delta}
      </div>
    `
      )
      .join('');
  }

  renderPearls(mod) {
    this.pearlsListEl.innerHTML = mod.pearls
      .map(
        (pearl) => `
      <li class="pearl-item">
        <span>🩺</span>
        <span>${pearl}</span>
      </li>
    `
      )
      .join('');
  }

  renderQuizzes(mod) {
    const quizzesMap = this.getQuizzesMap();
    const questions = quizzesMap[mod.id] || [];
    const t = this.ui;
    this.updateQuizScoreBadge();

    if (!questions.length) {
      this.quizContainerEl.innerHTML = '';
      return;
    }

    let qIdx = this.quizIndexByModule[mod.id] || 0;
    if (qIdx >= questions.length) qIdx = 0;
    const q = questions[qIdx];

    const answeredIdx = this.quizAnswers[q.id];
    const isAnswered = typeof answeredIdx === 'number';
    const isCorrect = answeredIdx === q.correctIndex;
    const correctLetter = String.fromCharCode(65 + q.correctIndex);

    const optionsHtml = q.options
      .map((optText, oIdx) => {
        let cls = 'quiz-opt-btn';
        if (isAnswered) {
          if (oIdx === q.correctIndex) cls += ' correct';
          else if (oIdx === answeredIdx) cls += ' wrong';
        }
        const letter = String.fromCharCode(65 + oIdx);
        return `
          <button type="button" class="${cls}" data-opt-idx="${oIdx}">
            <span class="opt-letter">${letter}</span>
            <span>${optText}</span>
          </button>
        `;
      })
      .join('');

    this.quizContainerEl.innerHTML = `
      <div class="quiz-card">
        <div class="quiz-stepper-bar">
          <span class="quiz-step-indicator">${t.stepIndicator(qIdx + 1, questions.length)}</span>
          <div class="quiz-nav-btns">
            <button type="button" class="mini-toggle-btn" id="prevQuizBtn" ${qIdx === 0 ? 'disabled' : ''}>${t.prevQuestion}</button>
            <button type="button" class="mini-toggle-btn" id="nextQuizBtn" ${qIdx === questions.length - 1 ? 'disabled' : ''}>${t.nextQuestion}</button>
            <button type="button" class="mini-toggle-btn active" id="loadQuizPresetBtn">${t.loadCaseBtn}</button>
          </div>
        </div>

        <p class="quiz-stem">${q.stem}</p>
        <div class="quiz-options">${optionsHtml}</div>

        <div class="quiz-feedback ${isAnswered ? '' : 'hidden'} ${isCorrect ? 'feedback-correct' : 'feedback-wrong'}">
          <strong>${isCorrect ? t.quizCorrect : t.quizWrong(correctLetter)}</strong>
          <p>${q.explanation}</p>
        </div>
      </div>
    `;

    this.quizContainerEl.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const selectedIdx = parseInt(btn.dataset.optIdx, 10);
        this.quizAnswers[q.id] = selectedIdx;
        this.saveQuizAnswers();
        this.tracker.recordQuizAnswer(mod.id, q.id, selectedIdx, q.correctIndex);
        this.renderSidebarNav();
        this.refreshProgressIndicators();
        this.renderQuizzes(mod);
      });
    });

    const prevBtn = document.getElementById('prevQuizBtn');
    const nextBtn = document.getElementById('nextQuizBtn');
    const loadBtn = document.getElementById('loadQuizPresetBtn');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        if (qIdx > 0) {
          this.quizIndexByModule[mod.id] = qIdx - 1;
          this.renderQuizzes(mod);
        }
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        if (qIdx < questions.length - 1) {
          this.quizIndexByModule[mod.id] = qIdx + 1;
          this.renderQuizzes(mod);
        }
      });
    }
    if (loadBtn) {
      loadBtn.addEventListener('click', () => {
        const targetPreset = mod.presets.find((p) => p.id === q.presetId);
        if (targetPreset) {
          this.applyPreset(mod, targetPreset);
          this.switchTab('sim');
        }
      });
    }
  }

  updateQuizScoreBadge() {
    let totalQ = 0;
    let correctQ = 0;
    let answeredQ = 0;
    const quizzesMap = this.getQuizzesMap();
    Object.values(quizzesMap).forEach((list) => {
      list.forEach((q) => {
        totalQ++;
        if (typeof this.quizAnswers[q.id] === 'number') {
          answeredQ++;
          if (this.quizAnswers[q.id] === q.correctIndex) correctQ++;
        }
      });
    });
    this.quizScoreBadgeEl.textContent = this.ui.quizScore(correctQ, answeredQ, totalQ);
  }

  renderFormulaReferenceDrawer() {
    const list = this.getModulesList();
    this.formulaReferenceContentEl.innerHTML = list
      .map(
        (mod) => `
      <div class="ref-card">
        <div class="ref-card-header">
          <span class="ref-num">${this.ui.lawBadge(mod.number)}</span>
          <h4>${mod.shortTitle}</h4>
        </div>
        <div class="ref-eq">${mod.equationHtml}</div>
        <p style="font-size: 0.8rem; color: var(--text-muted);">${mod.subtitle}</p>
      </div>
    `
      )
      .join('');
  }

  // ================= PRACTICAL PROGRESS TRACKING & REPORT DELIVERY =================

  startPracticalTimeTracker() {
    setInterval(() => {
      if (document.hidden) return;
      if (!this.studentModalEl.classList.contains('hidden')) return;
      this.tracker.recordActiveTick(this.activeModuleId, 1);
      if (!this.reportModalEl.classList.contains('hidden')) {
        // Keep header progress subtle without disturbing form focus inside modal
        this.refreshProgressIndicators();
      }
    }, 1000);
  }

  async probeServerReportStatus() {
    try {
      const resp = await fetch('/api/report-status', { cache: 'no-store' });
      if (!resp.ok) return;
      const data = await resp.json();
      this.serverReportStatus = {
        serverAvailable: Boolean(data.serverAvailable),
        localArchiveEnabled: Boolean(data.localArchiveEnabled)
      };
    } catch (_) {
      this.serverReportStatus = { serverAvailable: false, localArchiveEnabled: false };
    }
  }

  refreshProgressIndicators() {
    const summary = this.tracker.computeSummary(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.practicalConfig.completionCriteria
    );
    const pctText = this.isTr ? `%${summary.overallProgressPct}` : `${summary.overallProgressPct}%`;
    this.headerProgressBadgeEl.textContent = pctText;
    this.sidebarProgressPctEl.textContent = pctText;
    this.sidebarProgressFillEl.style.width = `${summary.overallProgressPct}%`;

    if (this.tracker.hasStudentIdentity()) {
      const firstName = this.tracker.state.student.fullName.split(/\s+/)[0];
      this.studentPillTextEl.textContent = `👤 ${firstName} (${this.tracker.state.student.studentId})`;
    } else {
      this.studentPillTextEl.textContent = this.ui.studentLoginBtn;
    }
  }

  canDismissStudentModal() {
    return this.studentModalMode === 'edit' && this.tracker.hasStudentIdentity();
  }

  openStudentModal(mode = 'fresh', reopenReportAfter = false) {
    this.studentModalMode = mode;
    this.reopenReportAfterStudentSave = reopenReportAfter;
    const st = this.tracker.state.student;

    const isResumePrompt = mode === 'resumeOrReset' && this.tracker.hasStudentIdentity();
    const isEdit = mode === 'edit' && this.tracker.hasStudentIdentity();

    this.closeStudentModalBtn.classList.toggle('hidden', !isEdit);
    this.resumeSessionBoxEl.classList.toggle('hidden', !isResumePrompt);
    this.studentModalDescEl.classList.toggle('hidden', isResumePrompt);
    this.studentOnboardingFormEl.classList.toggle('hidden', isResumePrompt);

    if (isResumePrompt) {
      const summary = this.tracker.computeSummary(
        this.getModulesList(),
        this.getQuizzesMap(),
        this.practicalConfig.completionCriteria
      );
      this.resumeSessionMetaEl.textContent = this.ui.resumeSessionMeta(
        st.fullName,
        st.studentId,
        summary.overallProgressPct,
        formatDuration(summary.totalActiveSeconds, this.lang)
      );
    } else {
      this.inputStudentNameEl.value = isEdit ? (st.fullName || '') : '';
      this.inputStudentIdEl.value = isEdit ? (st.studentId || '') : '';
      this.inputStudentGroupEl.value = isEdit ? (st.group || '') : '';
      this.inputStudentEmailEl.value = isEdit ? (st.email || '') : '';
      this.saveStudentBtn.textContent = isEdit ? this.ui.updateStudentBtn : this.ui.saveStudentBtn;
      setTimeout(() => this.inputStudentNameEl.focus(), 40);
    }

    this.studentModalEl.classList.remove('hidden');
  }

  closeStudentModal() {
    this.studentModalEl.classList.add('hidden');
  }

  openReportModal() {
    this.reportSubmitStatusEl.classList.add('hidden');
    this.renderReportModalContent();
    this.reportModalEl.classList.remove('hidden');
  }

  closeReportModal() {
    this.reportModalEl.classList.add('hidden');
  }

  getResolvedInstructorEmail() {
    return (
      this.inputInstructorEmailEl.value.trim() ||
      this.tracker.state.instructorEmailOverride ||
      this.practicalConfig.instructorEmail ||
      ''
    );
  }

  escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  renderReportModalContent() {
    const tr = this.isTr;
    const t = this.ui;
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      this.practicalConfig
    );
    const s = payload.summary;
    const letter = (idx) => (typeof idx === 'number' ? String.fromCharCode(65 + idx) : '—');

    // Identity & Checksum strip
    this.reportIdentityStripEl.innerHTML = `
      <div><strong>${tr ? 'Öğrenci:' : 'Student:'}</strong> ${this.escapeHtml(s.student.fullName || (tr ? '(Girilmedi)' : '(Not entered)'))}</div>
      <div><strong>${tr ? 'No:' : 'ID:'}</strong> ${this.escapeHtml(s.student.studentId || '—')}</div>
      <div><strong>${tr ? 'Grup:' : 'Group:'}</strong> ${this.escapeHtml(s.student.group || '—')}</div>
      <div><strong>${tr ? 'Süre:' : 'Active Time:'}</strong> ${this.escapeHtml(formatDuration(s.totalActiveSeconds, this.lang))}</div>
      <div><strong>${tr ? 'Doğrulama:' : 'Code:'}</strong> <span class="checksum-code">${this.escapeHtml(s.verificationCode)}</span></div>
    `;

    // 4 Report KPI tiles
    this.reportKpiGridEl.innerHTML = `
      <div class="report-kpi-tile">
        <span class="rk-label">${tr ? 'Genel İlerleme' : 'Overall Progress'}</span>
        <span class="rk-val">${tr ? '%' + s.overallProgressPct : s.overallProgressPct + '%'}</span>
        <span class="rk-sub">${s.completedModulesCount}/${s.totalModules} ${tr ? 'Modül Tamam' : 'Done'} · ${s.visitedModulesCount}/9 ${tr ? 'Ziyaret' : 'Visited'}</span>
      </div>
      <div class="report-kpi-tile">
        <span class="rk-label">${tr ? 'İlk Deneme Skoru' : '1st Attempt Quiz'}</span>
        <span class="rk-val">${s.firstAttemptCorrect} / ${s.totalQuestions}</span>
        <span class="rk-sub">${tr ? '%' + s.firstAttemptAccuracyPct + ' İlk Deneme' : s.firstAttemptAccuracyPct + '% 1st-Try Acc.'}</span>
      </div>
      <div class="report-kpi-tile">
        <span class="rk-label">${tr ? 'Güncel Vaka Skoru' : 'Final Quiz Score'}</span>
        <span class="rk-val">${s.latestCorrect} / ${s.totalQuestions}</span>
        <span class="rk-sub">${s.answeredQuestions}/${s.totalQuestions} ${tr ? 'Yanıt' : 'Ans.'} · ${s.totalQuizAttempts} ${tr ? 'Deneme' : 'Tries'}</span>
      </div>
      <div class="report-kpi-tile">
        <span class="rk-label">${tr ? 'Simülasyon Etkileşimi' : 'Lab Engagement'}</span>
        <span class="rk-val">${s.totalPresetsExplored}/${s.totalPresetsCount}</span>
        <span class="rk-sub">${s.totalSliderInteractions} Slider · ${s.chartsViewedCount}/9 ${tr ? 'Grafik' : 'Chart'} · ${s.stethoscopesUsedCount}/3 🔊</span>
      </div>
    `;

    // 9-Module Table
    const modRows = s.moduleBreakdown
      .map((m) => {
        const pillCls = m.status === 'completed' ? 'done' : m.status === 'in_progress' ? 'prog' : 'idle';
        const pillText = m.status === 'completed'
          ? t.statusCompleted
          : m.status === 'in_progress'
          ? t.statusInProgress
          : t.statusNotStarted;
        const tools = [];
        if (m.viewedChart) tools.push('📈');
        if (m.usedStethoscope) tools.push('🔊');
        if (m.viewedNotes) tools.push('📘');

        return `
          <tr>
            <td><strong>${m.number}. ${this.escapeHtml(m.shortTitle)}</strong></td>
            <td><span class="status-pill ${pillCls}">${pillText}</span></td>
            <td>${tr ? '%' + m.progressPct : m.progressPct + '%'}</td>
            <td>${this.escapeHtml(formatDuration(m.activeSeconds, this.lang))}</td>
            <td>${m.presetsExploredCount}/${m.totalPresetsCount}</td>
            <td>${m.sliderInteractions}</td>
            <td>${m.firstAttemptCorrect}/${m.questionsTotal} (${m.latestCorrect}/${m.questionsTotal})</td>
            <td>${tools.length ? tools.join(' ') : '—'}</td>
          </tr>
        `;
      })
      .join('');

    this.reportModulesTableEl.innerHTML = `
      <thead>
        <tr>
          <th>${tr ? 'Modül' : 'Module'}</th>
          <th>${tr ? 'Durum' : 'Status'}</th>
          <th>%</th>
          <th>${tr ? 'Süre' : 'Time'}</th>
          <th>${tr ? 'Senaryo' : 'Presets'}</th>
          <th>Slider</th>
          <th>${tr ? 'Vaka İlk (Son)' : 'Quiz 1st (Fin)'}</th>
          <th>${tr ? 'Araçlar' : 'Tools'}</th>
        </tr>
      </thead>
      <tbody>${modRows}</tbody>
    `;

    // 22-Question Detail Table
    this.reportQuizDetailsSummaryEl.textContent = t.reportQuizSummary(s.answeredQuestions, s.totalQuestions);
    const qRows = s.questionDetails
      .map((q) => `
        <tr>
          <td><strong>M${q.moduleNumber}</strong> · ${this.escapeHtml(q.moduleShortTitle)}</td>
          <td>${this.escapeHtml(q.stemPreview)}</td>
          <td>${q.answered ? `${letter(q.firstAnswerIndex)} ${q.firstAnswerCorrect ? '✓' : '✗'}` : '—'}</td>
          <td>${q.answered ? `${letter(q.latestAnswerIndex)} ${q.latestAnswerCorrect ? '✓' : '✗'}` : '—'}</td>
          <td>${letter(q.correctIndex)}</td>
          <td>${q.attemptCount}</td>
        </tr>
      `)
      .join('');

    this.reportQuizTableEl.innerHTML = `
      <thead>
        <tr>
          <th>${tr ? 'Modül' : 'Module'}</th>
          <th>${tr ? 'Soru Özeti' : 'Question'}</th>
          <th>${tr ? 'İlk' : '1st'}</th>
          <th>${tr ? 'Son' : 'Final'}</th>
          <th>${tr ? 'Doğru' : 'Key'}</th>
          <th>${tr ? 'Deneme' : 'Tries'}</th>
        </tr>
      </thead>
      <tbody>${qRows}</tbody>
    `;

    this.reflectionTextareaEl.value = this.tracker.state.reflectionNote || '';
    const resolvedEmail =
      this.tracker.state.instructorEmailOverride ||
      this.practicalConfig.instructorEmail ||
      '';
    if (!this.inputInstructorEmailEl.value && resolvedEmail) {
      this.inputInstructorEmailEl.value = resolvedEmail;
    }
  }

  showSubmitStatus(type, message) {
    this.reportSubmitStatusEl.className = `submit-status-box ${type}`;
    this.reportSubmitStatusEl.textContent = message;
    this.reportSubmitStatusEl.classList.remove('hidden');
  }

  async submitReportAutomatically() {
    const t = this.ui;
    if (!this.tracker.hasStudentIdentity()) {
      this.showSubmitStatus('warn', t.needStudentIdentity);
      this.closeReportModal();
      this.openStudentModal('fresh', true);
      return;
    }

    const recipient = this.getResolvedInstructorEmail();
    const cfg = this.practicalConfig;
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      cfg
    );
    payload.instructorEmail = recipient;
    const s = payload.summary;
    const subject = this.isTr
      ? `[HemodynIQ Pratik Raporu] ${s.student.fullName} (${s.student.studentId} | ${s.student.group || '-'}) — %${s.overallProgressPct} | İlk Deneme: ${s.firstAttemptCorrect}/${s.totalQuestions} [${s.verificationCode}]`
      : `[HemodynIQ Lab Report] ${s.student.fullName} (${s.student.studentId} | ${s.student.group || '-'}) — ${s.overallProgressPct}% | 1st Try: ${s.firstAttemptCorrect}/${s.totalQuestions} [${s.verificationCode}]`;

    this.sendReportEmailBtn.disabled = true;
    this.sendReportEmailBtn.textContent = t.sendingEmailBtn;

    try {
      // Optional silent backup copy if running on local server.py
      let localArchiveFile = null;
      if (this.serverReportStatus.serverAvailable) {
        try {
          const archResp = await fetch('/api/archive-report', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (archResp.ok) {
            const archData = await archResp.json();
            localArchiveFile = archData.savedFile || null;
          }
        } catch (_) {}
      }

      const structuredReportBody = {
        subject,
        instructorEmail: recipient || cfg.instructorEmail,
        courseName: payload.courseName,
        studentName: s.student.fullName,
        studentId: s.student.studentId,
        studentGroup: s.student.group || '-',
        studentEmail: s.student.email || '',
        overallProgressPct: s.overallProgressPct,
        completedModules: `${s.completedModulesCount}/${s.totalModules}`,
        visitedModules: `${s.visitedModulesCount}/${s.totalModules}`,
        totalActiveSeconds: s.totalActiveSeconds,
        totalActiveTime: formatDuration(s.totalActiveSeconds, this.lang),
        firstAttemptCorrect: s.firstAttemptCorrect,
        latestCorrect: s.latestCorrect,
        totalQuestions: s.totalQuestions,
        firstAttemptScore: `${s.firstAttemptCorrect}/${s.totalQuestions} (%${s.firstAttemptAccuracyPct})`,
        latestScore: `${s.latestCorrect}/${s.totalQuestions} (%${s.latestAccuracyPct})`,
        totalQuizAttempts: s.totalQuizAttempts,
        presetsExplored: `${s.totalPresetsExplored}/${s.totalPresetsCount}`,
        sliderInteractions: s.totalSliderInteractions,
        verificationCode: s.verificationCode,
        reflectionNote: s.reflectionNote || '',
        submittedAt: s.generatedAt,
        plainText: payload.plainText,
        htmlReport: payload.htmlReport
      };

      // 1. Google Apps Script Web App (CORS preflight-free text/plain JSON -> Email + Google Sheets!)
      if ((cfg.deliveryMode === 'auto' || cfg.deliveryMode === 'google_apps_script') && cfg.googleAppsScriptUrl) {
        const gasResp = await fetch(cfg.googleAppsScriptUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(structuredReportBody)
        });
        if (!gasResp.ok) {
          throw new Error(`Google Apps Script HTTP ${gasResp.status}`);
        }
        const gasData = await gasResp.json();
        if (!gasData.ok) {
          throw new Error(gasData.error || 'Google Apps Script error');
        }
        this.tracker.recordSubmission({
          method: 'google_apps_script',
          recipient: gasData.recipient || recipient || cfg.instructorEmail,
          verificationCode: s.verificationCode,
          emailSent: Boolean(gasData.emailSent)
        });
        if (gasData.emailSent) {
          this.showSubmitStatus('ok', t.submitGasEmailAndSheetOk(gasData.recipient || recipient || cfg.instructorEmail, s.verificationCode));
        } else {
          this.showSubmitStatus('ok', t.submitGasSheetOnlyOk(s.verificationCode));
        }
        return;
      }

      // 2. Microsoft Power Automate HTTP Webhook
      if ((cfg.deliveryMode === 'auto' || cfg.deliveryMode === 'power_automate') && cfg.powerAutomateWebhookUrl) {
        const paResp = await fetch(cfg.powerAutomateWebhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(structuredReportBody)
        });
        if (!paResp.ok) {
          throw new Error(`Power Automate HTTP ${paResp.status}`);
        }
        this.tracker.recordSubmission({
          method: 'power_automate',
          recipient: recipient || cfg.instructorEmail,
          verificationCode: s.verificationCode,
          emailSent: true
        });
        this.showSubmitStatus('ok', t.submitPowerAutomateOk(recipient || cfg.instructorEmail, s.verificationCode));
        return;
      }

      // 2. Formspree (Zero-password static form-to-email delivery)
      if ((cfg.deliveryMode === 'auto' || cfg.deliveryMode === 'formspree') && cfg.formspreeEndpoint) {
        const fResp = await fetch(cfg.formspreeEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            email: s.student.email || recipient || 'student@akdeniz.edu.tr',
            _replyto: s.student.email || undefined,
            _subject: subject,
            studentName: s.student.fullName,
            studentId: s.student.studentId,
            studentGroup: s.student.group || '-',
            overallProgressPct: `%${s.overallProgressPct}`,
            completedModules: `${s.completedModulesCount}/${s.totalModules}`,
            totalActiveTime: formatDuration(s.totalActiveSeconds, this.lang),
            firstAttemptScore: `${s.firstAttemptCorrect}/${s.totalQuestions} (%${s.firstAttemptAccuracyPct})`,
            latestScore: `${s.latestCorrect}/${s.totalQuestions} (%${s.latestAccuracyPct})`,
            totalQuizAttempts: s.totalQuizAttempts,
            verificationCode: s.verificationCode,
            reflectionNote: s.reflectionNote || '-',
            message: payload.plainText
          })
        });
        if (!fResp.ok) {
          let detail = `Formspree HTTP ${fResp.status}`;
          try {
            const errJson = await fResp.json();
            if (errJson.errors && errJson.errors.length) {
              detail = errJson.errors.map((e) => e.message).join('; ');
            }
          } catch (_) {}
          throw new Error(detail);
        }
        this.tracker.recordSubmission({
          method: 'formspree',
          recipient: recipient || cfg.instructorEmail,
          verificationCode: s.verificationCode,
          emailSent: true
        });
        this.showSubmitStatus('ok', t.submitFormspreeOk(recipient || cfg.instructorEmail, s.verificationCode));
        return;
      }

      // 3. No Formspree / Power Automate URL configured yet
      if (localArchiveFile) {
        this.tracker.recordSubmission({
          method: 'local_archive',
          recipient,
          verificationCode: s.verificationCode,
          emailSent: false
        });
        this.showSubmitStatus('warn', t.submitArchivedNoEndpoint(localArchiveFile, s.verificationCode));
      } else {
        this.showSubmitStatus('warn', t.submitNoBackendConfigured(s.verificationCode));
      }
    } catch (err) {
      this.showSubmitStatus('err', `${t.submitErrorPrefix}${err.message || err}`);
    } finally {
      this.sendReportEmailBtn.disabled = false;
      this.sendReportEmailBtn.textContent = t.sendEmailBtn;
    }
  }

  openPrintableReportWindow() {
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      this.practicalConfig
    );
    const win = window.open('', '_blank', 'width=940,height=780');
    if (!win) return;
    win.document.open();
    win.document.write(payload.htmlReport);
    win.document.close();
    win.focus();
    setTimeout(() => win.print(), 250);
  }

  async copyPlainTextReport() {
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      this.practicalConfig
    );
    try {
      await navigator.clipboard.writeText(payload.plainText);
    } catch (_) {
      const tmp = document.createElement('textarea');
      tmp.value = payload.plainText;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      document.body.removeChild(tmp);
    }
    this.copyReportBtn.textContent = this.ui.copiedReportBtn;
    setTimeout(() => {
      this.copyReportBtn.textContent = this.ui.copyReportBtn;
    }, 1800);
  }

  downloadJsonReport() {
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      this.practicalConfig
    );
    const exportObj = {
      appVersion: payload.appVersion,
      courseName: payload.courseName,
      instructorEmail: this.getResolvedInstructorEmail(),
      summary: payload.summary
    };
    const blob = new Blob([JSON.stringify(exportObj, null, 2)], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const sid = (payload.summary.student.studentId || 'student').replace(/[^A-Za-z0-9_-]/g, '_');
    a.href = url;
    a.download = `HemodynIQ_${sid}_${payload.summary.verificationCode}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  openMailtoFallback() {
    const payload = this.tracker.buildReportPayload(
      this.getModulesList(),
      this.getQuizzesMap(),
      this.lang,
      this.practicalConfig
    );
    const s = payload.summary;
    const recipient = this.getResolvedInstructorEmail();
    const subject = this.isTr
      ? `[HemodynIQ Pratik Raporu] ${s.student.fullName || 'Öğrenci'} (${s.student.studentId || '-'}) — %${s.overallProgressPct} [${s.verificationCode}]`
      : `[HemodynIQ Lab Report] ${s.student.fullName || 'Student'} (${s.student.studentId || '-'}) — ${s.overallProgressPct}% [${s.verificationCode}]`;

    // Keep mailto URL safely within client limits (~1800 chars encoded)
    const maxBodyChars = 1550;
    let body = payload.plainText;
    if (body.length > maxBodyChars) {
      body = `${body.slice(0, maxBodyChars)}\n...\n[${this.isTr ? 'Doğrulama Kodu' : 'Verification Code'}: ${s.verificationCode}]`;
    }

    const href = `mailto:${encodeURIComponent(recipient)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
  }

  resetAllStudentProgress() {
    this.tracker.resetSession();
    this.quizAnswers = {};
    this.saveQuizAnswers();
    MODULES_CONFIG.forEach((mod) => {
      this.moduleParams[mod.id] = { ...mod.baselineParams };
      this.quizIndexByModule[mod.id] = 0;
    });
    this.activeTab = 'sim';
    this.switchTab('sim');
    this.selectModule(MODULES_CONFIG[0].id, true);
    this.renderSidebarNav();
    this.refreshProgressIndicators();
  }

  startFreshStudentSession() {
    this.closeReportModal();
    this.resetAllStudentProgress();
    this.openStudentModal('fresh');
  }

  startAnimationLoop() {
    let lastTime = performance.now();
    const loop = (now) => {
      const rawDt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const dt = this.isPaused ? 0 : rawDt;

      if (this.activeTab === 'sim' && this.activeState && this.baselineState) {
        this.canvasSim.render(
          this.activeModuleId,
          this.activeState,
          this.baselineState,
          this.compareMode,
          dt,
          this.lang,
          this.theme
        );
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.hemodynIQ = new HemodynIQApp();
});
