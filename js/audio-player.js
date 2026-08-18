/**
 * Horizon Music Player - Universal Audio Streaming Engine & Live Audio Synthesizer
 * Features real audio streaming via JioSaavn 320kbps, Apple/iTunes & Jamendo API + Procedural Audio Fallback
 */

class AudioPlayerEngine {
  constructor() {
    this.audio = new Audio();
    this.audio.preload = "auto";

    // Playback state
    this.currentTrack = null;
    this.currentIndex = -1;
    this.queue = [];
    this.originalQueue = [];
    this.isPlaying = false;
    this.isLoadingAudio = false;

    // Timeline state
    this.logicalCurrentTime = 0;
    this.logicalDuration = 240;

    // Modes
    this.isShuffle = false;
    this.repeatMode = 'all'; // 'off' | 'all' | 'one'
    this.playbackRate = 1.0;
    this.masterVolume = 0.85;
    this.isMuted = false;

    // Stream cache to prevent repeated network requests
    this.streamCache = new Map();

    // Jamendo API Configuration
    this.jamendoClientId = localStorage.getItem('codealfa_jamendo_key') || 'b6747d04';

    // Favorites & Custom Uploads
    this.likedTrackIds = new Set(this.loadLikedSongs());
    this.userUploads = [];

    // Web Audio Synthesizer & Visualizer Analyser Node
    this.audioCtx = null;
    this.synthGain = null;
    this.analyser = null;
    this.synthTimer = null;
    this.synthBeatIndex = 0;

    // Callbacks
    this.onTrackChange = null;
    this.onStateChange = null;
    this.onTimeUpdate = null;
    this.onProgressUpdate = null;
    this.onQueueUpdate = null;
    this.onStatusChange = null;

    this.setupAudioListeners();
  }

  initWebAudio() {
    if (!this.audioCtx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.audioCtx = new AudioCtx();
        this.analyser = this.audioCtx.createAnalyser();
        this.analyser.fftSize = 256;
        this.analyser.smoothingTimeConstant = 0.82;

        this.synthGain = this.audioCtx.createGain();
        this.synthGain.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume * 0.45, this.audioCtx.currentTime);

        this.synthGain.connect(this.analyser);
        this.analyser.connect(this.audioCtx.destination);
      }
    }
    if (this.audioCtx && this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }
  }

  setupAudioListeners() {
    this.audio.addEventListener('play', () => {
      this.isPlaying = true;
      if (this.onStateChange) this.onStateChange(true);
      if (this.onStatusChange) this.onStatusChange('Playing Studio Audio 🎧');
    });

    this.audio.addEventListener('pause', () => {
      if (!this.isLoadingAudio) {
        this.isPlaying = false;
        if (this.onStateChange) this.onStateChange(false);
        if (this.onStatusChange) this.onStatusChange('Paused');
      }
    });

    this.audio.addEventListener('ended', () => {
      this.handleTrackCompletion();
    });

    this.audio.addEventListener('timeupdate', () => {
      if (this.audio.duration && !isNaN(this.audio.duration)) {
        this.logicalCurrentTime = this.audio.currentTime;
        this.logicalDuration = this.audio.duration;
        if (this.onTimeUpdate) {
          this.onTimeUpdate(this.logicalCurrentTime, this.logicalDuration);
        }
      }
    });

    this.audio.addEventListener('loadedmetadata', () => {
      if (this.audio.duration && !isNaN(this.audio.duration)) {
        this.logicalDuration = this.audio.duration;
        if (this.currentTrack) {
          this.currentTrack.duration = Math.round(this.audio.duration);
        }
        if (this.onTimeUpdate) {
          this.onTimeUpdate(this.logicalCurrentTime, this.logicalDuration);
        }
      }
    });

    this.audio.addEventListener('progress', () => {
      if (this.audio.buffered.length > 0 && this.audio.duration) {
        const bufferedEnd = this.audio.buffered.end(this.audio.buffered.length - 1);
        const percent = (bufferedEnd / this.audio.duration) * 100;
        if (this.onProgressUpdate) {
          this.onProgressUpdate(percent);
        }
      }
    });

    this.audio.addEventListener('error', () => {
      // If direct audio source fails, fallback gracefully to procedural synth
      console.warn('Audio element error, switching to procedural synth fallback');
      if (this.isPlaying && this.currentTrack) {
        this.startSynth(this.currentTrack);
        this.startProgressTicker();
        if (this.onStatusChange) this.onStatusChange('Synth Audio Mode');
      }
    });
  }

  loadLikedSongs() {
    try {
      const saved = localStorage.getItem('codealfa_liked_tracks');
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return ['track-1', 'track-3', 'track-10', 'track-12'];
  }

  saveLikedSongs() {
    try {
      localStorage.setItem('codealfa_liked_tracks', JSON.stringify([...this.likedTrackIds]));
    } catch (e) {}
  }

  toggleLike(trackId) {
    if (this.likedTrackIds.has(trackId)) {
      this.likedTrackIds.delete(trackId);
    } else {
      this.likedTrackIds.add(trackId);
    }
    this.saveLikedSongs();
    return this.likedTrackIds.has(trackId);
  }

  isLiked(trackId) {
    return this.likedTrackIds.has(trackId);
  }

  setQueue(tracks, startIndex = 0, autoPlay = true) {
    this.originalQueue = [...tracks];
    if (this.isShuffle) {
      this.queue = this.shuffleArray([...tracks]);
      const selected = tracks[startIndex];
      this.currentIndex = this.queue.findIndex(t => t.id === selected?.id);
      if (this.currentIndex === -1) this.currentIndex = 0;
    } else {
      this.queue = [...tracks];
      this.currentIndex = Math.max(0, Math.min(startIndex, tracks.length - 1));
    }

    if (this.onQueueUpdate) {
      this.onQueueUpdate(this.queue, this.currentIndex);
    }

    if (this.queue.length > 0 && autoPlay) {
      this.loadAndPlay(this.currentIndex);
    }
  }

  async fetchTrackAudio(track) {
    if (track.isCustomUpload && track.url) {
      return { audioUrl: track.url, cover: track.cover, duration: track.duration };
    }

    const query = `${track.title} ${track.artist || ''}`.trim();
    const cacheKey = query.toLowerCase();
    if (this.streamCache.has(cacheKey)) {
      return this.streamCache.get(cacheKey);
    }

    // 1. Primary Method: Complete Full-Length Song Stream (320kbps Studio Audio)
    try {
      const res = await fetch(`/api/full-song?q=${encodeURIComponent(query)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.song && data.song.streamUrl) {
          const result = {
            audioUrl: data.song.streamUrl,
            cover: data.song.cover || track.cover,
            duration: data.song.duration || track.duration || 240,
            isFullSong: true
          };
          this.streamCache.set(cacheKey, result);
          return result;
        }
      }
    } catch (e) {
      console.warn('Full song stream query error:', e);
    }

    // 2. Secondary Fallback: Apple / iTunes High-Quality Studio Preview Stream
    try {
      const res = await fetch(`https://itunes.apple.com/search?term=${encodeURIComponent(query)}&entity=song&limit=1`);
      if (res.ok) {
        const data = await res.json();
        if (data.results && data.results.length > 0) {
          const item = data.results[0];
          if (item.previewUrl) {
            const highResCover = item.artworkUrl100 ? item.artworkUrl100.replace('100x100bb', '600x600bb') : track.cover;
            const result = {
              audioUrl: item.previewUrl,
              cover: highResCover,
              duration: Math.round(item.trackTimeMillis / 1000) || 30,
              isFullSong: false
            };
            this.streamCache.set(cacheKey, result);
            return result;
          }
        }
      }
    } catch (e) {
      console.warn('iTunes search error:', e);
    }

    // 3. Third Fallback: Jamendo API
    if (this.jamendoClientId) {
      try {
        const res = await fetch(`https://api.jamendo.com/v3.0/tracks/?client_id=${this.jamendoClientId}&format=json&namesearch=${encodeURIComponent(track.title)}&limit=1`);
        if (res.ok) {
          const data = await res.json();
          if (data.results && data.results.length > 0) {
            const jItem = data.results[0];
            if (jItem.audio) {
              const result = {
                audioUrl: jItem.audio,
                cover: jItem.image || track.cover,
                duration: jItem.duration || 180,
                isFullSong: true
              };
              this.streamCache.set(cacheKey, result);
              return result;
            }
          }
        }
      } catch (e) {
        console.warn('Jamendo search error:', e);
      }
    }

    return null;
  }

  async loadAndPlay(index) {
    if (index < 0 || index >= this.queue.length) return;

    this.initWebAudio();
    this.stopSynth();
    this.stopProgressTicker();

    this.currentIndex = index;
    const track = this.queue[index];
    this.currentTrack = track;

    this.logicalDuration = track.duration || 240;
    this.logicalCurrentTime = 0;

    if (this.onTrackChange) {
      this.onTrackChange(track, index);
    }

    if (this.onStatusChange) {
      this.onStatusChange('Loading real audio stream...');
    }

    this.isLoadingAudio = true;
    const streamData = await this.fetchTrackAudio(track);
    this.isLoadingAudio = false;

    // Update duration & cover if real full metadata was retrieved
    if (streamData) {
      if (streamData.duration) {
        this.logicalDuration = streamData.duration;
        track.duration = streamData.duration;
      }
      if (streamData.cover && streamData.cover !== track.cover) {
        track.cover = streamData.cover;
      }
      if (this.onTrackChange) {
        this.onTrackChange(track, index);
      }
    }

    if (streamData && streamData.audioUrl) {
      // Real Full-Length Audio Playback (320kbps Original Studio Master)
      this.audio.src = streamData.audioUrl;
      this.audio.volume = this.isMuted ? 0 : this.masterVolume;
      this.audio.playbackRate = this.playbackRate;

      this.isPlaying = true;
      const playPromise = this.audio.play();
      if (playPromise !== undefined) {
        playPromise.then(() => {
          if (this.onStateChange) this.onStateChange(true);
          if (this.onStatusChange) {
            this.onStatusChange(streamData.isFullSong ? 'Full Song 320kbps 🎵' : 'Streaming Studio Audio 🎧');
          }
        }).catch(err => {
          console.warn('Audio play autoplay prevented or failed:', err);
          this.startSynth(track);
          this.startProgressTicker();
        });
      }
    } else {
      // Melodic procedural synthesizer fallback
      if (this.onStatusChange) this.onStatusChange('Synth Audio Mode');
      this.isPlaying = true;
      this.startSynth(track);
      this.startProgressTicker();
      if (this.onStateChange) this.onStateChange(true);
    }
  }

  // =========================================================================
  // Web Audio Dynamic Procedural Synthesizer (Fallback Mode)
  // =========================================================================
  startSynth(track) {
    this.stopSynth();
    this.initWebAudio();
    if (!this.audioCtx) return;

    const scales = {
      "Hindi & Bollywood": [261.63, 293.66, 329.63, 349.23, 392.00, 440.00, 493.88, 523.25],
      "Punjabi Mega Hits": [146.83, 174.61, 196.00, 220.00, 261.63, 293.66, 349.23, 392.00],
      "English & International Pop": [220.00, 246.94, 261.63, 293.66, 329.63, 349.23, 392.00, 440.00],
      "EDM & Dance": [130.81, 164.81, 196.00, 246.94, 261.63, 329.63, 392.00, 523.25],
      "Rock & Classics": [164.81, 196.00, 220.00, 246.94, 293.66, 329.63, 392.00, 440.00],
      "Lo-Fi & Study Chill": [174.61, 220.00, 261.63, 329.63, 392.00, 440.00, 523.25, 659.25],
      "Ambient & Deep Meditation": [130.81, 164.81, 196.00, 220.00, 261.63, 329.63, 392.00, 440.00]
    };

    const genre = track.genre || "Hindi & Bollywood";
    const currentScale = scales[genre] || scales["Hindi & Bollywood"];
    const tempo = genre === "EDM & Dance" ? 128 : (genre === "Punjabi Mega Hits" ? 104 : 85);
    const beatInterval = (60 / tempo) * 500 / this.playbackRate;

    this.synthBeatIndex = 0;

    this.synthTimer = setInterval(() => {
      if (!this.isPlaying || !this.audioCtx) return;

      const now = this.audioCtx.currentTime;
      const beat = this.synthBeatIndex % 16;
      this.synthBeatIndex++;

      const noteIdx = (beat * 3 + (track.id?.length || 0)) % currentScale.length;
      const freq = currentScale[noteIdx];

      const osc = this.audioCtx.createOscillator();
      const noteGain = this.audioCtx.createGain();

      osc.type = genre.includes("Ambient") ? 'sine' : (genre.includes("EDM") ? 'sawtooth' : 'triangle');
      osc.frequency.setValueAtTime(freq, now);

      noteGain.gain.setValueAtTime(0.001, now);
      noteGain.gain.exponentialRampToValueAtTime(0.15, now + 0.05);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, now + (beatInterval / 1000) * 1.5);

      osc.connect(noteGain);
      noteGain.connect(this.synthGain);

      osc.start(now);
      osc.stop(now + (beatInterval / 1000) * 1.6);

      if (beat % 4 === 0) {
        const bassOsc = this.audioCtx.createOscillator();
        const bassGain = this.audioCtx.createGain();

        bassOsc.type = 'sine';
        bassOsc.frequency.setValueAtTime(currentScale[0] / 2, now);

        bassGain.gain.setValueAtTime(0.001, now);
        bassGain.gain.exponentialRampToValueAtTime(0.28, now + 0.04);
        bassGain.gain.exponentialRampToValueAtTime(0.0001, now + (beatInterval / 1000) * 2);

        bassOsc.connect(bassGain);
        bassGain.connect(this.synthGain);

        bassOsc.start(now);
        bassOsc.stop(now + (beatInterval / 1000) * 2.1);
      }
    }, beatInterval);
  }

  stopSynth() {
    if (this.synthTimer) {
      clearInterval(this.synthTimer);
      this.synthTimer = null;
    }
  }

  startProgressTicker() {
    this.stopProgressTicker();
    this.ticker = setInterval(() => {
      if (!this.isPlaying) return;

      this.logicalCurrentTime += 1 * this.playbackRate;
      if (this.onTimeUpdate) {
        this.onTimeUpdate(this.logicalCurrentTime, this.logicalDuration);
      }

      if (this.logicalCurrentTime >= this.logicalDuration) {
        this.handleTrackCompletion();
      }
    }, 1000);
  }

  stopProgressTicker() {
    if (this.ticker) {
      clearInterval(this.ticker);
      this.ticker = null;
    }
  }

  togglePlayPause() {
    if (!this.currentTrack && this.queue.length > 0) {
      this.loadAndPlay(0);
      return;
    }

    this.initWebAudio();

    if (this.isPlaying) {
      this.isPlaying = false;
      this.stopSynth();
      this.audio.pause();
      this.stopProgressTicker();
      if (this.onStateChange) this.onStateChange(false);
      if (this.onStatusChange) this.onStatusChange('Paused');
    } else {
      this.isPlaying = true;
      if (this.audio.src) {
        this.audio.play().catch(() => {
          if (this.currentTrack) this.startSynth(this.currentTrack);
        });
      } else if (this.currentTrack) {
        this.startSynth(this.currentTrack);
      }
      if (this.synthTimer) {
        this.startProgressTicker();
      }
      if (this.onStateChange) this.onStateChange(true);
      if (this.onStatusChange) this.onStatusChange('Playing Studio Audio 🎧');
    }
  }

  nextTrack() {
    if (this.queue.length === 0) return;

    if (this.repeatMode === 'one') {
      this.seekTo(0);
      return;
    }

    let nextIndex = this.currentIndex + 1;
    if (nextIndex >= this.queue.length) {
      if (this.repeatMode === 'all') {
        nextIndex = 0;
      } else {
        this.togglePlayPause();
        return;
      }
    }

    this.loadAndPlay(nextIndex);
  }

  prevTrack() {
    if (this.queue.length === 0) return;

    if (this.logicalCurrentTime > 3) {
      this.seekTo(0);
      return;
    }

    let prevIndex = this.currentIndex - 1;
    if (prevIndex < 0) {
      prevIndex = this.repeatMode === 'all' ? this.queue.length - 1 : 0;
    }

    this.loadAndPlay(prevIndex);
  }

  seekTo(seconds) {
    if (!this.currentTrack) return;
    this.logicalCurrentTime = Math.max(0, Math.min(seconds, this.logicalDuration));

    if (this.audio.src && this.audio.duration) {
      this.audio.currentTime = this.logicalCurrentTime;
    }

    if (this.onTimeUpdate) {
      this.onTimeUpdate(this.logicalCurrentTime, this.logicalDuration);
    }
  }

  rewind(seconds = 10) {
    this.seekTo(this.logicalCurrentTime - seconds);
  }

  fastForward(seconds = 10) {
    this.seekTo(this.logicalCurrentTime + seconds);
  }

  setVolume(volumePercent) {
    const vol = Math.max(0, Math.min(1, volumePercent / 100));
    this.masterVolume = vol;
    this.audio.volume = this.isMuted ? 0 : vol;
    if (this.synthGain && this.audioCtx) {
      this.synthGain.gain.setValueAtTime(this.isMuted ? 0 : vol * 0.45, this.audioCtx.currentTime);
    }
  }

  getVolume() {
    return Math.round(this.masterVolume * 100);
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    this.audio.muted = this.isMuted;
    if (this.synthGain && this.audioCtx) {
      this.synthGain.gain.setValueAtTime(this.isMuted ? 0 : this.masterVolume * 0.45, this.audioCtx.currentTime);
    }
    return this.isMuted;
  }

  setPlaybackSpeed(speed) {
    this.playbackRate = parseFloat(speed) || 1.0;
    this.audio.playbackRate = this.playbackRate;
    if (this.isPlaying && this.synthTimer && this.currentTrack) {
      this.startSynth(this.currentTrack);
    }
  }

  toggleShuffle() {
    this.isShuffle = !this.isShuffle;
    const currentTrack = this.currentTrack;

    if (this.isShuffle) {
      this.queue = this.shuffleArray([...this.originalQueue]);
      if (currentTrack) {
        this.currentIndex = this.queue.findIndex(t => t.id === currentTrack.id);
      }
    } else {
      this.queue = [...this.originalQueue];
      if (currentTrack) {
        this.currentIndex = this.queue.findIndex(t => t.id === currentTrack.id);
      }
    }

    if (this.onQueueUpdate) {
      this.onQueueUpdate(this.queue, this.currentIndex);
    }
    return this.isShuffle;
  }

  cycleRepeat() {
    if (this.repeatMode === 'off') {
      this.repeatMode = 'all';
    } else if (this.repeatMode === 'all') {
      this.repeatMode = 'one';
    } else {
      this.repeatMode = 'off';
    }
    return this.repeatMode;
  }

  handleTrackCompletion() {
    if (this.repeatMode === 'one') {
      this.seekTo(0);
      this.audio.play().catch(() => {});
    } else {
      this.nextTrack();
    }
  }

  shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  addUserUploadedFiles(files) {
    const addedTracks = [];
    Array.from(files).forEach((file, idx) => {
      const nameParts = file.name.replace(/\.[^/.]+$/, "").split("-");
      const title = nameParts.length > 1 ? nameParts[1].trim() : nameParts[0].trim();
      const artist = nameParts.length > 1 ? nameParts[0].trim() : "Custom Upload";
      const objectUrl = URL.createObjectURL(file);

      const track = {
        id: `upload-${Date.now()}-${idx}`,
        title: title || file.name,
        artist: artist,
        album: "Local Uploads",
        genre: "My Uploads",
        category: "uploads",
        duration: 240,
        color: "#1db954",
        cover: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&auto=format&fit=crop&q=80",
        url: objectUrl,
        isCustomUpload: true
      };

      const tempAudio = new Audio(objectUrl);
      tempAudio.addEventListener('loadedmetadata', () => {
        if (tempAudio.duration && !isNaN(tempAudio.duration)) {
          track.duration = Math.round(tempAudio.duration);
          if (this.currentTrack?.id === track.id) {
            this.logicalDuration = track.duration;
            if (this.onTimeUpdate) this.onTimeUpdate(this.logicalCurrentTime, this.logicalDuration);
          }
        }
      });

      this.userUploads.unshift(track);
      addedTracks.push(track);
    });

    return addedTracks;
  }
}
