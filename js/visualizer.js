/**
 * CodeAlfa Music Player - Audio Visualizer Engine
 * Connects to Web Audio API AnalyserNode with 60fps Frequency Bars & Oscilloscope Waves.
 */

class AudioVisualizer {
  constructor(canvasElement, playerEngine) {
    this.canvas = canvasElement;
    this.ctx = canvasElement.getContext('2d');
    this.player = playerEngine;

    this.mode = 'bars'; // 'bars' | 'wave'
    this.accentColor = '#1db954';
    this.isPlaying = false;

    // Peak caps animation cache for bars mode
    this.peaks = [];
    this.synthPhase = 0;

    this.initCanvasSize();
    window.addEventListener('resize', () => this.initCanvasSize());
  }

  initCanvasSize() {
    const rect = this.canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    this.canvas.width = (rect.width || 380) * dpr;
    this.canvas.height = (rect.height || 100) * dpr;
    this.ctx.scale(dpr, dpr);
    this.logicalWidth = rect.width || 380;
    this.logicalHeight = rect.height || 100;
  }

  setMode(mode) {
    this.mode = mode;
  }

  setAccentColor(color) {
    this.accentColor = color || '#1db954';
  }

  setPlaybackState(isPlaying) {
    this.isPlaying = isPlaying;
  }

  start() {
    const render = () => {
      this.draw();
      requestAnimationFrame(render);
    };
    requestAnimationFrame(render);
  }

  draw() {
    const width = this.logicalWidth || 380;
    const height = this.logicalHeight || 100;

    this.ctx.clearRect(0, 0, width, height);

    if (this.mode === 'bars') {
      this.drawBars(width, height);
    } else {
      this.drawWave(width, height);
    }
  }

  drawBars(width, height) {
    const barCount = 42;
    const barWidth = (width / barCount) - 3;
    let frequencyData = [];

    const analyser = this.player.analyser;

    if (analyser && this.isPlaying) {
      const bufferLength = analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      analyser.getByteFrequencyData(dataArray);

      const step = Math.floor(bufferLength / barCount);
      for (let i = 0; i < barCount; i++) {
        frequencyData.push(dataArray[i * step] || 0);
      }
    } else if (this.isPlaying) {
      this.synthPhase += 0.08;
      const t = Date.now() * 0.003;
      for (let i = 0; i < barCount; i++) {
        const val1 = Math.sin(t * 2 + i * 0.25);
        const val2 = Math.cos(t * 1.3 - i * 0.35);
        const beat = Math.sin(t * 4) > 0.6 ? 40 : 0;
        const normalized = Math.max(12, Math.abs(val1 * 0.6 + val2 * 0.4) * 220 + beat);
        frequencyData.push(normalized);
      }
    } else {
      const t = Date.now() * 0.0015;
      for (let i = 0; i < barCount; i++) {
        frequencyData.push(6 + Math.sin(t + i * 0.3) * 4);
      }
    }

    while (this.peaks.length < barCount) {
      this.peaks.push(0);
    }

    for (let i = 0; i < barCount; i++) {
      const value = frequencyData[i] || 0;
      const barHeight = Math.max(4, (value / 255) * (height - 12));
      const x = i * (barWidth + 3) + 2;
      const y = height - barHeight;

      if (barHeight > this.peaks[i]) {
        this.peaks[i] = barHeight;
      } else {
        this.peaks[i] = Math.max(4, this.peaks[i] - 0.75);
      }
      const peakY = height - this.peaks[i] - 3;

      const gradient = this.ctx.createLinearGradient(0, height, 0, y);
      gradient.addColorStop(0, 'rgba(255, 255, 255, 0.05)');
      gradient.addColorStop(0.5, this.accentColor);
      gradient.addColorStop(1, '#ffffff');

      this.ctx.fillStyle = gradient;
      this.ctx.shadowColor = this.accentColor;
      this.ctx.shadowBlur = this.isPlaying ? 8 : 2;

      const radius = 2;
      this.ctx.beginPath();
      this.ctx.roundRect(x, y, barWidth, barHeight, [radius, radius, 0, 0]);
      this.ctx.fill();

      this.ctx.fillStyle = '#ffffff';
      this.ctx.shadowBlur = 10;
      this.ctx.shadowColor = '#ffffff';
      this.ctx.beginPath();
      this.ctx.roundRect(x, peakY, barWidth, 2, [1, 1, 1, 1]);
      this.ctx.fill();
    }

    this.ctx.shadowBlur = 0;
  }

  drawWave(width, height) {
    const centerY = height / 2;
    this.ctx.shadowColor = this.accentColor;
    this.ctx.shadowBlur = this.isPlaying ? 12 : 3;

    const analyser = this.player.analyser;
    let timeData = null;

    if (analyser && this.isPlaying) {
      const bufferLength = analyser.fftSize;
      timeData = new Uint8Array(bufferLength);
      analyser.getByteTimeDomainData(timeData);
    }

    const waveCount = 3;
    for (let w = 0; w < waveCount; w++) {
      this.ctx.beginPath();
      const alpha = (w + 1) / (waveCount * 1.5);
      this.ctx.strokeStyle = this.accentColor;
      this.ctx.lineWidth = w === 0 ? 3 : 1.5;
      this.ctx.globalAlpha = alpha;

      const step = 4;
      const t = Date.now() * 0.003;
      const speedOffset = w * 0.7;

      for (let x = 0; x <= width; x += step) {
        let amp = 0;
        if (timeData && this.isPlaying) {
          const sliceIndex = Math.floor((x / width) * timeData.length);
          const v = (timeData[sliceIndex] / 128.0) - 1.0;
          amp = v * (height * 0.45) * (1 - w * 0.2);
        } else if (this.isPlaying) {
          const envelope = Math.sin((x / width) * Math.PI);
          const freq1 = Math.sin((x * 0.035) + t * 3 + speedOffset);
          const freq2 = Math.cos((x * 0.015) - t * 2 + speedOffset);
          amp = (freq1 * 0.7 + freq2 * 0.3) * (height * 0.38) * envelope;
        } else {
          const envelope = Math.sin((x / width) * Math.PI);
          amp = Math.sin((x * 0.02) + t) * 4 * envelope;
        }

        const y = centerY + amp;
        if (x === 0) {
          this.ctx.moveTo(x, y);
        } else {
          this.ctx.lineTo(x, y);
        }
      }
      this.ctx.stroke();
    }

    this.ctx.globalAlpha = 1.0;
    this.ctx.shadowBlur = 0;
  }
}
