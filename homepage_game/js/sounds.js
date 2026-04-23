const SoundManager = (() => {
  let ctx = null;
  let isMuted = false;
  let volume = 0.3;
  const settingsApi = window.CircleWiseSettings || null;

  function readStoredValue(key) {
    if (settingsApi && typeof settingsApi.readStorageValue === 'function') {
      return settingsApi.readStorageValue(key);
    }
    try {
      return localStorage.getItem(key);
    } catch (error) {
      return null;
    }
  }

  function writeStoredValue(key, value) {
    if (settingsApi && typeof settingsApi.writeStorageValue === 'function') {
      settingsApi.writeStorageValue(key, value);
      return;
    }
    try {
      localStorage.setItem(key, value);
    } catch (error) {
      // Ignore persistence errors; runtime state still works.
    }
  }

  function getCtx() {
    if (!ctx) {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctx;
  }

  function resume() {
    const context = getCtx();
    if (context.state === 'suspended') {
      context.resume();
    }
  }

  const storedMuted = readStoredValue('ch_sound_muted');
  if (storedMuted !== null) {
    isMuted = storedMuted === 'true';
  }

  const storedVolume = readStoredValue('ch_sound_volume');
  if (storedVolume !== null) {
    volume = Math.max(0, Math.min(1, parseFloat(storedVolume) || 0.3));
  }

  function tone(frequency, duration, type = 'sine', multiplier = 1) {
    if (isMuted) return;

    resume();
    const context = getCtx();
    const oscillator = context.createOscillator();
    const gain = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    gain.gain.setValueAtTime(volume * multiplier, context.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + duration);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  }

  return {
    click() {
      tone(800, 0.08, 'sine', 0.4);
    },
    hover() {
      tone(600, 0.05, 'sine', 0.15);
    },
    success() {
      tone(523.25, 0.15, 'sine', 0.5);
      setTimeout(() => tone(659.25, 0.15, 'sine', 0.5), 100);
      setTimeout(() => tone(783.99, 0.2, 'sine', 0.5), 200);
    },
    error() {
      tone(200, 0.3, 'square', 0.3);
      setTimeout(() => tone(150, 0.3, 'square', 0.3), 150);
    },
    levelUp() {
      [523.25, 659.25, 783.99, 1046.50].forEach((frequency, index) => {
        setTimeout(() => tone(frequency, 0.2, 'sine', 0.5), index * 120);
      });
    },
    notification() {
      tone(880, 0.1, 'sine', 0.4);
      setTimeout(() => tone(1108.73, 0.15, 'sine', 0.4), 120);
    },
    tick() {
      tone(1000, 0.03, 'sine', 0.2);
    },
    pop() {
      tone(1200, 0.05, 'sine', 0.5);
    },
    whoosh() {
      if (isMuted) return;
      resume();
      const context = getCtx();
      const oscillator = context.createOscillator();
      const gain = context.createGain();

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(400, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(100, context.currentTime + 0.3);
      gain.gain.setValueAtTime(volume * 0.3, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.3);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(context.currentTime);
      oscillator.stop(context.currentTime + 0.3);
    },
    gameOver() {
      [392, 349.23, 329.63, 261.63].forEach((frequency, index) => {
        setTimeout(() => tone(frequency, 0.3, 'triangle', 0.5), index * 200);
      });
    },
    toggle() {
      isMuted = !isMuted;
      writeStoredValue('ch_sound_muted', isMuted ? 'true' : 'false');
      return isMuted;
    },
    get muted() {
      return isMuted;
    },
    setVolume(nextVolume) {
      volume = Math.max(0, Math.min(1, nextVolume));
      writeStoredValue('ch_sound_volume', String(volume));
    },
    get currentVolume() {
      return volume;
    },
    init() {
      const unlock = () => {
        resume();
        document.removeEventListener('click', unlock);
        document.removeEventListener('touchstart', unlock);
        document.removeEventListener('keydown', unlock);
      };

      document.addEventListener('click', unlock);
      document.addEventListener('touchstart', unlock);
      document.addEventListener('keydown', unlock);
    }
  };
})();

SoundManager.init();
