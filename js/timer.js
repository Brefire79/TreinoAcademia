// ============================================
// CRONÔMETRO DE DESCANSO COM SOM
// ============================================

const RestTimer = {
  interval: null,
  timeLeft: 0,
  totalTime: 0,
  isRunning: false,
  audioContext: null,
  
  elements: {
    label: null,
    time: null,
    bar: null,
    barFill: null
  },

  // Inicializar elementos DOM
  init() {
    this.elements.label = document.querySelector('.rest__label');
    this.elements.time = document.querySelector('.rest__time');
    this.elements.bar = document.querySelector('.rest__bar');
    this.elements.barFill = document.querySelector('.rest__barFill');
  },

  // Iniciar cronômetro
  start(seconds = 60) {
    this.stop(); // Para qualquer timer anterior
    
    this.totalTime = seconds;
    this.timeLeft = seconds;
    this.isRunning = true;

    this.elements.label.textContent = 'Descansando...';
    this.updateDisplay();

    this.interval = setInterval(() => {
      this.timeLeft--;
      this.updateDisplay();

      if (this.timeLeft <= 0) {
        this.finish();
      }
    }, 1000);
  },

  // Parar cronômetro
  stop() {
    if (this.interval) {
      clearInterval(this.interval);
      this.interval = null;
    }
    this.isRunning = false;
    this.elements.label.textContent = 'Descanso';
    this.elements.time.textContent = '--:--';
    this.elements.barFill.style.width = '0%';
  },

  // Atualizar display
  updateDisplay() {
    const minutes = Math.floor(this.timeLeft / 60);
    const seconds = this.timeLeft % 60;
    this.elements.time.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    
    const progress = ((this.totalTime - this.timeLeft) / this.totalTime) * 100;
    this.elements.barFill.style.width = `${progress}%`;
  },

  // Finalizar (tocar som)
  finish() {
    this.stop();
    this.elements.label.textContent = 'Descanso concluído!';
    this.elements.time.textContent = '00:00';
    this.elements.barFill.style.width = '100%';
    
    if (Data.settings.soundEnabled) {
      this.playBeep();
    }

    // Vibrar se disponível
    if (navigator.vibrate) {
      navigator.vibrate([200, 100, 200]);
    }
  },

  // Tocar beep usando Web Audio API
  playBeep() {
    try {
      // Criar contexto de áudio se não existir
      if (!this.audioContext) {
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
      }

      const ctx = this.audioContext;
      const now = ctx.currentTime;

      // Criar oscilador (tom)
      const oscillator = ctx.createOscillator();
      const gainNode = ctx.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(ctx.destination);

      // Configurar som
      oscillator.frequency.value = 800; // 800 Hz
      gainNode.gain.setValueAtTime(0.3, now);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.3);

      // Tocar
      oscillator.start(now);
      oscillator.stop(now + 0.3);

      // Segundo beep
      setTimeout(() => {
        const osc2 = ctx.createOscillator();
        const gain2 = ctx.createGain();
        osc2.connect(gain2);
        gain2.connect(ctx.destination);
        osc2.frequency.value = 1000;
        gain2.gain.setValueAtTime(0.3, ctx.currentTime);
        gain2.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
        osc2.start(ctx.currentTime);
        osc2.stop(ctx.currentTime + 0.3);
      }, 350);

    } catch (error) {
      console.error('Erro ao tocar som:', error);
    }
  }
};
