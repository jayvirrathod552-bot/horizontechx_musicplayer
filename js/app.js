/**
 * Horizon Music Player - Main Application Coordinator (Vanilla JS ES6+)
 * Connects Catalog Data, Web Audio Synthesizer Visualizer, and Audio Player Engine.
 */

document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Player Engine & Visualizer
  const player = new AudioPlayerEngine();
  const visualizerCanvas = document.getElementById('audioVisualizerCanvas');
  const visualizer = new AudioVisualizer(visualizerCanvas, player);
  visualizer.start();

  // 2. Application State
  let currentFilterCategory = 'all';
  let selectedArtistFilter = null;
  let activeSearchQuery = '';
  let filteredSongList = [...MASTER_SONG_CATALOG];
  let renderedChunkCount = 80;

  // 3. DOM Elements Cache
  // Stage & Vinyl Elements
  const heroAlbumCover = document.getElementById('heroAlbumCover');
  const vinylCenterCover = document.getElementById('vinylCenterCover');
  const vinylStageContainer = document.getElementById('vinylStageContainer');
  const heroSongTitle = document.getElementById('heroSongTitle');
  const heroSongArtist = document.getElementById('heroSongArtist');
  const heroSongGenre = document.getElementById('heroSongGenre');
  const heroSongAlbum = document.getElementById('heroSongAlbum');
  const btnHeroLike = document.getElementById('btnHeroLike');
  const playbackStatusPill = document.getElementById('playbackStatusPill');
  const statusPillText = document.getElementById('statusPillText');

  // Ambient spheres
  const ambientSphere1 = document.getElementById('ambientSphere1');
  const ambientSphere2 = document.getElementById('ambientSphere2');

  // Controls Elements
  const btnPlayPause = document.getElementById('btnPlayPause');
  const btnPrev = document.getElementById('btnPrev');
  const btnNext = document.getElementById('btnNext');
  const btnRewind10 = document.getElementById('btnRewind10');
  const btnForward10 = document.getElementById('btnForward10');
  const btnShuffle = document.getElementById('btnShuffle');
  const btnRepeat = document.getElementById('btnRepeat');
  const speedSelector = document.getElementById('speedSelector');
  const volumeSlider = document.getElementById('volumeSlider');
  const btnMute = document.getElementById('btnMute');
  const volumePercentText = document.getElementById('volumePercentText');

  // Timeline Scrub Elements
  const timelineScrubContainer = document.getElementById('timelineScrubContainer');
  const timelineProgressBar = document.getElementById('timelineProgressBar');
  const timelineBufferBar = document.getElementById('timelineBufferBar');
  const scrubTooltip = document.getElementById('scrubTooltip');
  const timeElapsed = document.getElementById('timeElapsed');
  const timeTotal = document.getElementById('timeTotal');

  // Visualizer Mode Toggles
  const btnVizBars = document.getElementById('btnVizBars');
  const btnVizWave = document.getElementById('btnVizWave');

  // Right Explorer Elements
  const searchInput = document.getElementById('searchInput');
  const searchClearBtn = document.getElementById('searchClearBtn');
  const categoryPillsBar = document.getElementById('categoryPillsBar');
  const artistsScrollRail = document.getElementById('artistsScrollRail');
  const artistProfileBanner = document.getElementById('artistProfileBanner');
  const bannerArtistAvatar = document.getElementById('bannerArtistAvatar');
  const bannerArtistName = document.getElementById('bannerArtistName');
  const bannerArtistStats = document.getElementById('bannerArtistStats');
  const btnBannerPlayArtist = document.getElementById('btnBannerPlayArtist');
  const btnBannerClearFilter = document.getElementById('btnBannerClearFilter');
  const trackQueueContainer = document.getElementById('trackQueueContainer');

  // Uploads & Dropzone
  const localDropzone = document.getElementById('localDropzone');
  const btnBrowseLocal = document.getElementById('btnBrowseLocal');
  const btnUploadTrigger = document.getElementById('btnUploadTrigger');
  const hiddenFileInput = document.getElementById('hiddenFileInput');

  // Modal & Shortcuts
  const btnShortcutsModal = document.getElementById('btnShortcutsModal');
  const shortcutsModal = document.getElementById('shortcutsModal');
  const btnCloseShortcuts = document.getElementById('btnCloseShortcuts');
  const toastContainer = document.getElementById('toastContainer');

  // =========================================================================
  // 4. Helper Functions
  // =========================================================================
  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function showToast(message, icon = '🎵') {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(15px)';
      setTimeout(() => toast.remove(), 350);
    }, 2800);
  }

  function updateDynamicTheme(color) {
    if (!color) color = '#1db954';
    document.documentElement.style.setProperty('--accent-primary', color);
    document.documentElement.style.setProperty('--accent-glow', `${color}55`);
    visualizer.setAccentColor(color);

    if (ambientSphere1) {
      ambientSphere1.style.background = `radial-gradient(circle, ${color} 0%, transparent 70%)`;
    }
  }

  // =========================================================================
  // 5. Popular Artists Rail Initialization
  // =========================================================================
  function renderArtistsRail() {
    artistsScrollRail.innerHTML = '';
    POPULAR_ARTISTS.forEach((artist) => {
      const card = document.createElement('div');
      card.className = 'artist-avatar-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.title = `Explore ${artist.name} discography`;

      card.innerHTML = `
        <div class="artist-avatar-wrap">
          <img src="${artist.avatar}" alt="${artist.name}" loading="lazy">
          <span class="artist-verified-badge" title="Verified Spotify Artist">✓</span>
        </div>
        <span class="artist-avatar-name">${artist.name}</span>
      `;

      card.addEventListener('click', () => openArtistProfile(artist));
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArtistProfile(artist);
        }
      });

      artistsScrollRail.appendChild(card);
    });
  }

  function openArtistProfile(artist) {
    selectedArtistFilter = artist;
    bannerArtistAvatar.src = artist.avatar;
    bannerArtistName.textContent = artist.name;
    bannerArtistStats.textContent = `${artist.listeners} Monthly Listeners • ${artist.genre}`;
    artistProfileBanner.style.display = 'flex';

    document.querySelectorAll('.cat-pill').forEach(btn => btn.classList.remove('active'));

    filterAndRenderQueue();
    showToast(`Showing ${filteredSongList.length} tracks by ${artist.name}`, '🌟');
  }

  function clearArtistFilter() {
    selectedArtistFilter = null;
    artistProfileBanner.style.display = 'none';
    const allPill = document.querySelector('.cat-pill[data-cat="all"]');
    if (allPill) allPill.classList.add('active');
    currentFilterCategory = 'all';
    filterAndRenderQueue();
  }

  // =========================================================================
  // 6. Track Queue Filtering & High-Performance Rendering
  // =========================================================================
  function filterAndRenderQueue(resetScroll = true) {
    const q = activeSearchQuery.toLowerCase().trim();

    filteredSongList = MASTER_SONG_CATALOG.concat(player.userUploads).filter((song) => {
      if (q) {
        const matchesQuery =
          song.title.toLowerCase().includes(q) ||
          song.artist.toLowerCase().includes(q) ||
          song.album.toLowerCase().includes(q) ||
          song.genre.toLowerCase().includes(q);
        if (!matchesQuery) return false;
      }

      if (selectedArtistFilter) {
        const matchesArtist =
          (song.artistId && song.artistId === selectedArtistFilter.id) ||
          song.artist.toLowerCase().includes(selectedArtistFilter.name.toLowerCase());
        if (!matchesArtist) return false;
      }

      if (currentFilterCategory === 'all') return true;
      if (currentFilterCategory === 'liked') return player.isLiked(song.id);
      if (currentFilterCategory === 'uploads') return song.category === 'uploads' || song.isCustomUpload;
      return song.category === currentFilterCategory;
    });

    renderedChunkCount = 80;
    renderQueueRows();

    if (resetScroll) {
      trackQueueContainer.scrollTop = 0;
    }
  }

  function renderQueueRows() {
    trackQueueContainer.innerHTML = '';
    const slice = filteredSongList.slice(0, renderedChunkCount);

    if (slice.length === 0) {
      trackQueueContainer.innerHTML = `
        <div class="empty-state">
          <div class="empty-state-icon">🔍</div>
          <h3>No tracks found</h3>
          <p>Try searching for a different artist, song, or clear your active filters.</p>
        </div>
      `;
      return;
    }

    const fragment = document.createDocumentFragment();

    slice.forEach((song, index) => {
      const isCurrentPlaying = player.currentTrack?.id === song.id;
      const isSongLiked = player.isLiked(song.id);

      const row = document.createElement('div');
      row.className = `track-row ${isCurrentPlaying ? 'active' : ''}`;
      row.dataset.id = song.id;
      row.dataset.index = index;
      row.setAttribute('role', 'listitem');
      row.setAttribute('tabindex', '0');

      row.innerHTML = `
        <div class="col-index">
          ${isCurrentPlaying && player.isPlaying ?
            '<div class="row-eq-anim"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>' :
            (index + 1)}
        </div>
        <div class="col-thumb">
          <img src="${song.cover}" alt="${song.title}" class="track-thumb-img" loading="lazy">
        </div>
        <div class="track-meta">
          <div class="row-track-title">${song.title}</div>
          <div class="row-track-artist" title="View artist">${song.artist}</div>
        </div>
        <div class="col-album">${song.album}</div>
        <div class="col-duration">${formatTime(song.duration)}</div>
        <div class="col-actions">
          <button class="btn-row-like ${isSongLiked ? 'active' : ''}" title="${isSongLiked ? 'Unlike' : 'Like'}">
            ♥
          </button>
        </div>
      `;

      row.addEventListener('click', (e) => {
        if (e.target.closest('.btn-row-like')) {
          e.stopPropagation();
          const isLikedNow = player.toggleLike(song.id);
          const likeBtn = row.querySelector('.btn-row-like');
          if (likeBtn) likeBtn.classList.toggle('active', isLikedNow);
          if (player.currentTrack?.id === song.id) {
            btnHeroLike.classList.toggle('active', isLikedNow);
          }
          showToast(isLikedNow ? `Added "${song.title}" to Liked Songs` : `Removed "${song.title}" from Liked Songs`, '❤️');
          if (currentFilterCategory === 'liked') {
            filterAndRenderQueue(false);
          }
          return;
        }

        if (e.target.closest('.row-track-artist')) {
          e.stopPropagation();
          const foundArtist = POPULAR_ARTISTS.find(a => a.name.toLowerCase() === song.artist.toLowerCase());
          if (foundArtist) {
            openArtistProfile(foundArtist);
          } else {
            selectedArtistFilter = {
              id: 'custom-' + song.artist.toLowerCase().replace(/\s+/g, '-'),
              name: song.artist,
              avatar: song.cover,
              listeners: "25.0M+",
              genre: song.genre || "Featured Artist"
            };
            bannerArtistAvatar.src = song.cover;
            bannerArtistName.textContent = song.artist;
            bannerArtistStats.textContent = `Featured Artist • ${song.genre || 'Popular Music'}`;
            artistProfileBanner.style.display = 'flex';
            filterAndRenderQueue();
          }
          return;
        }

        // Set queue and play
        player.setQueue(filteredSongList, index, true);
      });

      fragment.appendChild(row);
    });

    trackQueueContainer.appendChild(fragment);

    // Automatically resolve real movie/album artwork for visible tracks in the list
    resolveRealArtworkForTracks(slice);
  }

  // Background artwork resolver for track rows
  const artworkFetchQueue = new Set();

  function resolveRealArtworkForTracks(tracks) {
    tracks.slice(0, 35).forEach(async (song) => {
      if (song.hasRealCover || song.isCustomUpload || artworkFetchQueue.has(song.id)) return;
      artworkFetchQueue.add(song.id);

      try {
        const query = `${song.title} ${song.artist}`.trim();
        const res = await fetch(`/api/full-song?q=${encodeURIComponent(query)}`);
        if (res.ok) {
          const data = await res.json();
          if (data.success && data.song && data.song.cover) {
            song.cover = data.song.cover;
            song.hasRealCover = true;

            const row = trackQueueContainer.querySelector(`.track-row[data-id="${song.id}"]`);
            if (row) {
              const thumb = row.querySelector('.track-thumb-img');
              if (thumb) thumb.src = song.cover;
            }

            if (player.currentTrack?.id === song.id) {
              heroAlbumCover.src = song.cover;
              vinylCenterCover.src = song.cover;
            }
          }
        }
      } catch (e) {}
    });
  }

  // Progressive scroll loading
  trackQueueContainer.addEventListener('scroll', () => {
    if (trackQueueContainer.scrollTop + trackQueueContainer.clientHeight >= trackQueueContainer.scrollHeight - 180) {
      if (renderedChunkCount < filteredSongList.length) {
        renderedChunkCount += 60;
        renderQueueRows();
      }
    }
  });

  // =========================================================================
  // 7. Event Listeners & Player Bindings
  // =========================================================================

  player.onTrackChange = (track) => {
    heroSongTitle.textContent = track.title;
    heroSongArtist.textContent = track.artist;
    heroSongGenre.textContent = track.genre || 'Music';
    heroSongAlbum.textContent = `• ${track.album || ''}`;
    heroAlbumCover.src = track.cover;
    vinylCenterCover.src = track.cover;

    const isLiked = player.isLiked(track.id);
    btnHeroLike.classList.toggle('active', isLiked);

    updateDynamicTheme(track.color);
    timeTotal.textContent = formatTime(track.duration);

    // Refresh row active indicators and update row thumbnail to match left stage cover
    document.querySelectorAll('.track-row').forEach((row) => {
      const isThis = row.dataset.id === track.id;
      row.classList.toggle('active', isThis);
      
      if (isThis) {
        const thumbImg = row.querySelector('.track-thumb-img');
        if (thumbImg && track.cover) {
          thumbImg.src = track.cover;
        }
      }

      const colIdx = row.querySelector('.col-index');
      if (colIdx) {
        if (isThis && player.isPlaying) {
          colIdx.innerHTML = `<div class="row-eq-anim"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
        } else {
          const originalIndex = filteredSongList.findIndex(s => s.id === row.dataset.id);
          colIdx.textContent = (originalIndex !== -1 ? originalIndex + 1 : '#');
        }
      }
    });
  };

  player.onStatusChange = (status) => {
    if (statusPillText) {
      statusPillText.textContent = status;
    }
  };

  player.onStateChange = (isPlaying) => {
    visualizer.setPlaybackState(isPlaying);
    if (isPlaying) {
      btnPlayPause.textContent = '⏸';
      btnPlayPause.title = 'Pause (Space)';
      vinylStageContainer.classList.add('is-playing');
      if (statusPillText && (!statusPillText.textContent || statusPillText.textContent === 'Paused')) {
        statusPillText.textContent = 'Full Song 320kbps 🎵';
      }
      playbackStatusPill.style.borderColor = 'rgba(29, 185, 84, 0.4)';
    } else {
      btnPlayPause.textContent = '▶';
      btnPlayPause.title = 'Play (Space)';
      vinylStageContainer.classList.remove('is-playing');
      statusPillText.textContent = 'Paused';
      playbackStatusPill.style.borderColor = 'rgba(255, 255, 255, 0.15)';
    }

    const activeRow = trackQueueContainer.querySelector('.track-row.active');
    if (activeRow) {
      const colIdx = activeRow.querySelector('.col-index');
      if (colIdx) {
        if (isPlaying) {
          colIdx.innerHTML = `<div class="row-eq-anim"><div class="eq-bar"></div><div class="eq-bar"></div><div class="eq-bar"></div></div>`;
        } else {
          const originalIndex = filteredSongList.findIndex(s => s.id === activeRow.dataset.id);
          colIdx.textContent = (originalIndex !== -1 ? originalIndex + 1 : '#');
        }
      }
    }
  };

  player.onTimeUpdate = (currentTime, duration) => {
    timeElapsed.textContent = formatTime(currentTime);
    if (duration > 0) {
      const progressPercent = (currentTime / duration) * 100;
      timelineProgressBar.style.width = `${progressPercent}%`;
      timelineScrubContainer.setAttribute('aria-valuenow', Math.round(progressPercent));
    }
  };

  player.onProgressUpdate = (percent) => {
    timelineBufferBar.style.width = `${percent}%`;
  };

  // Scrubbing
  let isScrubbing = false;

  function handleScrub(e) {
    const rect = timelineScrubContainer.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const targetSeconds = pos * player.logicalDuration;
    player.seekTo(targetSeconds);
    timelineProgressBar.style.width = `${pos * 100}%`;
    timeElapsed.textContent = formatTime(targetSeconds);
  }

  timelineScrubContainer.addEventListener('mousedown', (e) => {
    isScrubbing = true;
    handleScrub(e);
  });

  window.addEventListener('mousemove', (e) => {
    if (isScrubbing) {
      handleScrub(e);
    }
  });

  window.addEventListener('mouseup', () => {
    isScrubbing = false;
  });

  timelineScrubContainer.addEventListener('mousemove', (e) => {
    const rect = timelineScrubContainer.getBoundingClientRect();
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const hoverSeconds = pos * (player.logicalDuration || 240);
    scrubTooltip.textContent = formatTime(hoverSeconds);
    scrubTooltip.style.left = `${pos * 100}%`;
  });

  // Controls
  btnPlayPause.addEventListener('click', () => player.togglePlayPause());
  btnPrev.addEventListener('click', () => player.prevTrack());
  btnNext.addEventListener('click', () => player.nextTrack());
  btnRewind10.addEventListener('click', () => {
    player.rewind(10);
    showToast('Rewound 10 seconds', '⏪');
  });
  btnForward10.addEventListener('click', () => {
    player.fastForward(10);
    showToast('Forwarded 10 seconds', '⏩');
  });

  btnShuffle.addEventListener('click', () => {
    const isShuffle = player.toggleShuffle();
    btnShuffle.classList.toggle('active', isShuffle);
    showToast(isShuffle ? 'Shuffle Queue ON' : 'Shuffle Queue OFF', '🔀');
  });

  btnRepeat.addEventListener('click', () => {
    const mode = player.cycleRepeat();
    if (mode === 'all') {
      btnRepeat.textContent = '🔁';
      btnRepeat.classList.add('active');
      showToast('Repeat: Repeat All Queue', '🔁');
    } else if (mode === 'one') {
      btnRepeat.textContent = '🔂';
      btnRepeat.classList.add('active');
      showToast('Repeat: Repeat Current Track', '🔂');
    } else {
      btnRepeat.textContent = '🔁';
      btnRepeat.classList.remove('active');
      showToast('Repeat: OFF', '➡️');
    }
  });

  speedSelector.addEventListener('change', (e) => {
    player.setPlaybackSpeed(e.target.value);
    showToast(`Speed set to ${e.target.value}x`, '⚡');
  });

  volumeSlider.addEventListener('input', (e) => {
    const val = parseInt(e.target.value, 10);
    player.setVolume(val);
    volumePercentText.textContent = `${val}%`;
    btnMute.textContent = val === 0 ? '🔇' : (val < 50 ? '🔉' : '🔊');
  });

  btnMute.addEventListener('click', () => {
    const isMuted = player.toggleMute();
    btnMute.textContent = isMuted ? '🔇' : (player.getVolume() < 50 ? '🔉' : '🔊');
    volumeSlider.value = isMuted ? 0 : player.getVolume();
    volumePercentText.textContent = `${volumeSlider.value}%`;
    showToast(isMuted ? 'Muted' : `Volume: ${player.getVolume()}%`, isMuted ? '🔇' : '🔊');
  });

  btnHeroLike.addEventListener('click', () => {
    if (!player.currentTrack) return;
    const isLiked = player.toggleLike(player.currentTrack.id);
    btnHeroLike.classList.toggle('active', isLiked);

    const activeRow = trackQueueContainer.querySelector(`.track-row[data-id="${player.currentTrack.id}"]`);
    if (activeRow) {
      const likeBtn = activeRow.querySelector('.btn-row-like');
      if (likeBtn) likeBtn.classList.toggle('active', isLiked);
    }
    showToast(isLiked ? `Added "${player.currentTrack.title}" to Liked Songs` : `Removed "${player.currentTrack.title}" from Liked Songs`, '❤️');
    if (currentFilterCategory === 'liked') {
      filterAndRenderQueue(false);
    }
  });

  // Visualizer Mode
  btnVizBars.addEventListener('click', () => {
    visualizer.setMode('bars');
    btnVizBars.classList.add('active');
    btnVizWave.classList.remove('active');
    showToast('Visualizer: 60FPS Frequency Spectrum', '📊');
  });

  btnVizWave.addEventListener('click', () => {
    visualizer.setMode('wave');
    btnVizWave.classList.add('active');
    btnVizBars.classList.remove('active');
    showToast('Visualizer: Real-Time Oscilloscope Wave', '🌊');
  });

  // Search & Filters
  searchInput.addEventListener('input', (e) => {
    activeSearchQuery = e.target.value;
    searchClearBtn.style.display = activeSearchQuery ? 'block' : 'none';
    filterAndRenderQueue();
  });

  searchClearBtn.addEventListener('click', () => {
    searchInput.value = '';
    activeSearchQuery = '';
    searchClearBtn.style.display = 'none';
    filterAndRenderQueue();
    searchInput.focus();
  });

  categoryPillsBar.addEventListener('click', (e) => {
    const pill = e.target.closest('.cat-pill');
    if (!pill) return;

    categoryPillsBar.querySelectorAll('.cat-pill').forEach(b => b.classList.remove('active'));
    pill.classList.add('active');

    selectedArtistFilter = null;
    artistProfileBanner.style.display = 'none';

    currentFilterCategory = pill.dataset.cat;
    filterAndRenderQueue();
  });

  btnBannerPlayArtist.addEventListener('click', () => {
    if (filteredSongList.length > 0) {
      player.setQueue(filteredSongList, 0, true);
      showToast(`Playing discography of ${selectedArtistFilter.name}`, '▶');
    }
  });

  btnBannerClearFilter.addEventListener('click', clearArtistFilter);

  // Uploads
  btnUploadTrigger.addEventListener('click', () => hiddenFileInput.click());
  btnBrowseLocal.addEventListener('click', () => hiddenFileInput.click());

  hiddenFileInput.addEventListener('change', (e) => {
    if (e.target.files.length > 0) {
      const newTracks = player.addUserUploadedFiles(e.target.files);
      showToast(`Imported ${newTracks.length} local audio track(s)`, '📁');
      const uploadPill = document.querySelector('.cat-pill[data-cat="uploads"]');
      if (uploadPill) uploadPill.click();
    }
  });

  // Dropzone
  ['dragenter', 'dragover'].forEach(name => {
    localDropzone.addEventListener(name, (e) => {
      e.preventDefault();
      localDropzone.classList.add('drag-active');
    });
  });

  ['dragleave', 'drop'].forEach(name => {
    localDropzone.addEventListener(name, (e) => {
      e.preventDefault();
      localDropzone.classList.remove('drag-active');
    });
  });

  localDropzone.addEventListener('drop', (e) => {
    if (e.dataTransfer.files.length > 0) {
      const newTracks = player.addUserUploadedFiles(e.dataTransfer.files);
      showToast(`Imported ${newTracks.length} dropped file(s)`, '📁');
      const uploadPill = document.querySelector('.cat-pill[data-cat="uploads"]');
      if (uploadPill) uploadPill.click();
    }
  });

  // Shortcuts Modal
  btnShortcutsModal.addEventListener('click', () => {
    shortcutsModal.classList.add('open');
    shortcutsModal.setAttribute('aria-hidden', 'false');
  });

  btnCloseShortcuts.addEventListener('click', () => {
    shortcutsModal.classList.remove('open');
    shortcutsModal.setAttribute('aria-hidden', 'true');
  });

  shortcutsModal.addEventListener('click', (e) => {
    if (e.target === shortcutsModal) {
      shortcutsModal.classList.remove('open');
      shortcutsModal.setAttribute('aria-hidden', 'true');
    }
  });

  // Keyboard Shortcuts
  window.addEventListener('keydown', (e) => {
    if (document.activeElement === searchInput) {
      if (e.key === 'Escape') searchInput.blur();
      return;
    }

    if (e.key === '?' || (e.shiftKey && e.key === '/')) {
      shortcutsModal.classList.toggle('open');
      return;
    }

    if (e.key === 'Escape') {
      shortcutsModal.classList.remove('open');
      return;
    }

    if (e.code === 'Space') {
      e.preventDefault();
      player.togglePlayPause();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      player.nextTrack();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      player.prevTrack();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const currentVol = player.getVolume();
      const nextVol = Math.min(100, currentVol + 5);
      volumeSlider.value = nextVol;
      player.setVolume(nextVol);
      volumePercentText.textContent = `${nextVol}%`;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const currentVol = player.getVolume();
      const nextVol = Math.max(0, currentVol - 5);
      volumeSlider.value = nextVol;
      player.setVolume(nextVol);
      volumePercentText.textContent = `${nextVol}%`;
    } else if (e.key.toLowerCase() === 'm') {
      btnMute.click();
    } else if (e.key.toLowerCase() === 's') {
      btnShuffle.click();
    } else if (e.key.toLowerCase() === 'l') {
      btnRepeat.click();
    } else if (e.key.toLowerCase() === 'f') {
      btnHeroLike.click();
    } else if (e.key.toLowerCase() === 'j') {
      btnRewind10.click();
    } else if (e.key.toLowerCase() === 'k') {
      btnForward10.click();
    }
  });

  // Bootstrap
  renderArtistsRail();
  filterAndRenderQueue();

  player.setQueue(MASTER_SONG_CATALOG, 0, false);
  player.currentTrack = MASTER_SONG_CATALOG[0];
  player.onTrackChange(MASTER_SONG_CATALOG[0]);
  updateDynamicTheme(MASTER_SONG_CATALOG[0].color);
});
