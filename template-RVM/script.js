/**
 * @fileoverview Aplicación de Cronómetro y Cuenta Atrás.
 * Arquitectura basada en principios SOLID y Vanilla JS.
 * @author Gemini Assistant
 */

"use strict";

/**
 * Constantes Globales de Estilo
 */
const THEME = {
    COLOR_START: '#7cfc00',
    COLOR_PAUSE: '#ff4500',
    COLOR_CONTINUE: '#3b82f6',
    COLOR_TEXT_DARK: '#0f172a',
    COLOR_TEXT_LIGHT: '#ffffff'
};

/**
 * Clase encargada de generar el sonido de alarma sin archivos externos.
 * (Single Responsibility Principle)
 */
class NotificationService {
    constructor() {
        this.audioCtx = null;
    }

    /**
     * Toca una secuencia de pitidos tipo alarma.
     */
    playAlarm() {
        if (!this.audioCtx) this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        
        const playBeep = (time, freq) => {
            const osc = this.audioCtx.createOscillator();
            const gain = this.audioCtx.createGain();
            osc.connect(gain);
            gain.connect(this.audioCtx.destination);
            
            osc.frequency.setValueAtTime(freq, time);
            gain.gain.setValueAtTime(0, time);
            gain.gain.linearRampToValueAtTime(0.3, time + 0.05);
            gain.gain.linearRampToValueAtTime(0, time + 0.4);
            
            osc.start(time);
            osc.stop(time + 0.5);
        };

        const now = this.audioCtx.currentTime;
        [0, 0.6, 1.2].forEach(delay => playBeep(now + delay, 880));
    }
}

/**
 * Motor de lógica temporal.
 */
class TimeEngine {
    constructor() {
        this.reset();
    }

    reset() {
        this.startTime = 0;
        this.elapsedTime = 0;
        this.interval = null;
        this.isRunning = false;
    }

    format(ms) {
        const totalSeconds = Math.floor(ms / 1000);
        const h = Math.floor(totalSeconds / 3600);
        const m = Math.floor((totalSeconds % 3600) / 60);
        const s = totalSeconds % 60;
        const mss = ms % 1000;
        return {
            main: `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`,
            ms: String(mss).padStart(3, '0')
        };
    }
}

/**
 * Controlador Principal de la App.
 */
class ChronosApp {
    constructor() {
        this.engine = new TimeEngine();
        this.notifier = new NotificationService();
        this.currentMode = null; // 'STOPWATCH' | 'COUNTDOWN'
        this.inputBuffer = "";
        this.countdownLimit = 0;

        this.init();
    }

    init() {
        this.cacheDOM();
        this.bindEvents();
        this.renderNumpad();
    }

    cacheDOM() {
        this.sections = {
            menu: document.getElementById('section-menu'),
            setup: document.getElementById('section-setup'),
            exec: document.getElementById('section-exec')
        };
        this.backBtn = document.getElementById('nav-back-btn');
        this.setupDisplay = document.getElementById('setup-timer-display');
        this.execMainDisplay = document.getElementById('exec-main-digits');
        this.execMsDisplay = document.getElementById('exec-ms-digits');
        this.primaryBtn = document.getElementById('primary-exec-btn');
    }

    bindEvents() {
        // Navegación
        document.getElementById('btn-goto-stopwatch').onclick = () => this.routeTo('STOPWATCH');
        document.getElementById('btn-goto-countdown').onclick = () => this.routeTo('COUNTDOWN_SETUP');
        this.backBtn.onclick = () => this.handleBack();

        // Ejecución
        this.primaryBtn.onclick = () => this.toggleTimer();
        document.getElementById('secondary-exec-btn').onclick = () => this.resetTimer();

        // Configuración
        document.getElementById('confirm-setup-btn').onclick = () => this.confirmCountdown();
        document.getElementById('clear-setup-btn').onclick = () => {
            this.inputBuffer = "";
            this.updateSetupUI();
        };

        // Teclado
        window.onkeydown = (e) => this.handleKeyboard(e);
    }

    /**
     * Gestiona el cambio de vistas.
     */
    routeTo(dest) {
        Object.values(this.sections).forEach(s => s.classList.add('hidden-section'));
        this.backBtn.classList.remove('hidden-section');

        switch(dest) {
            case 'MENU':
                this.sections.menu.classList.remove('hidden-section');
                this.backBtn.classList.add('hidden-section');
                this.stopEngine();
                break;
            case 'STOPWATCH':
                this.currentMode = 'STOPWATCH';
                this.engine.reset();
                this.updateExecUI(0);
                this.setBtnState('start');
                this.sections.exec.classList.remove('hidden-section');
                break;
            case 'COUNTDOWN_SETUP':
                this.currentMode = 'COUNTDOWN';
                this.inputBuffer = "";
                this.updateSetupUI();
                this.sections.setup.classList.remove('hidden-section');
                break;
            case 'EXECUTION':
                this.sections.exec.classList.remove('hidden-section');
                break;
        }
    }

    handleBack() {
        if (!this.sections.exec.classList.contains('hidden-section') && this.currentMode === 'COUNTDOWN') {
            this.stopEngine();
            this.routeTo('COUNTDOWN_SETUP');
        } else {
            this.routeTo('MENU');
        }
    }

    // --- LÓGICA DE CONTROL ---

    confirmCountdown() {
        if (!this.inputBuffer) return;
        const p = this.inputBuffer.padStart(6, '0');
        const h = parseInt(p.slice(0, 2)), m = parseInt(p.slice(2, 4)), s = parseInt(p.slice(4, 6));
        this.countdownLimit = (h * 3600 + m * 60 + s) * 1000;
        
        if (this.countdownLimit === 0) return;
        
        this.engine.elapsedTime = this.countdownLimit;
        this.updateExecUI(this.engine.elapsedTime);
        this.setBtnState('start');
        this.routeTo('EXECUTION');
    }

    toggleTimer() {
        if (this.engine.isRunning) {
            this.stopEngine();
            this.setBtnState('continue');
        } else {
            this.startEngine();
            this.setBtnState('pause');
        }
    }

    startEngine() {
        this.engine.isRunning = true;
        const startTimestamp = Date.now();
        const initial = this.engine.elapsedTime;

        this.engine.interval = setInterval(() => {
            const now = Date.now();
            const delta = now - startTimestamp;

            if (this.currentMode === 'STOPWATCH') {
                this.engine.elapsedTime = initial + delta;
            } else {
                this.engine.elapsedTime = Math.max(0, initial - delta);
                if (this.engine.elapsedTime === 0) {
                    this.stopEngine();
                    this.notifier.playAlarm();
                    this.setBtnState('start');
                }
            }
            this.updateExecUI(this.engine.elapsedTime);
        }, 10);
    }

    stopEngine() {
        clearInterval(this.engine.interval);
        this.engine.isRunning = false;
    }

    resetTimer() {
        this.stopEngine();
        this.engine.elapsedTime = (this.currentMode === 'STOPWATCH') ? 0 : this.countdownLimit;
        this.updateExecUI(this.engine.elapsedTime);
        this.setBtnState('start');
    }

    // --- INTERFAZ ---

    updateExecUI(ms) {
        const time = this.engine.format(ms);
        this.execMainDisplay.textContent = time.main;
        this.execMsDisplay.textContent = time.ms;
    }

    updateSetupUI() {
        const p = this.inputBuffer.padStart(6, '0');
        this.setupDisplay.textContent = `${p.slice(0,2)}:${p.slice(2,4)}:${p.slice(4,6)}`;
        this.setupDisplay.style.color = this.inputBuffer.length > 0 ? THEME.COLOR_TEXT_DARK : '#cbd5e1';
    }

    setBtnState(state) {
        this.primaryBtn.style.color = THEME.COLOR_TEXT_DARK;
        switch(state) {
            case 'start':
                this.primaryBtn.textContent = "Start";
                this.primaryBtn.style.backgroundColor = THEME.COLOR_START;
                break;
            case 'pause':
                this.primaryBtn.textContent = "Pause";
                this.primaryBtn.style.backgroundColor = THEME.COLOR_PAUSE;
                break;
            case 'continue':
                this.primaryBtn.textContent = "Continue";
                this.primaryBtn.style.backgroundColor = THEME.COLOR_CONTINUE;
                this.primaryBtn.style.color = THEME.COLOR_TEXT_LIGHT;
                break;
        }
    }

    renderNumpad() {
        const grid = document.getElementById('numpad-grid');
        [7,8,9,4,5,6,1,2,3,0].forEach(n => {
            const b = document.createElement('button');
            b.className = "bg-[#7cfc00] border-4 border-black py-4 rounded-xl font-black text-2xl btn-shadow";
            b.textContent = n;
            b.onclick = () => {
                if (this.inputBuffer.length < 6) {
                    this.inputBuffer += n;
                    this.updateSetupUI();
                }
            };
            grid.appendChild(b);
        });
    }

    handleKeyboard(e) {
        if (e.code === 'Space') {
            e.preventDefault();
            if (!this.sections.exec.classList.contains('hidden-section')) this.toggleTimer();
        }
        if (e.key >= '0' && e.key <= '9' && !this.sections.setup.classList.contains('hidden-section')) {
            if (this.inputBuffer.length < 6) {
                this.inputBuffer += e.key;
                this.updateSetupUI();
            }
        }
        if (e.code === 'Enter' && !this.sections.setup.classList.contains('hidden-section')) this.confirmCountdown();
        if (e.code === 'Escape' || e.code === 'Backspace') this.handleBack();
    }
}

// Iniciar aplicación
document.addEventListener('DOMContentLoaded', () => new ChronosApp());